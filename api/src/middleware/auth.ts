import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
// Note: Kinde SDK will be properly configured when we have actual credentials
import { config } from '../config/environment';
import { AuthenticationError, AuthorizationError } from './errorHandler';
import { logger } from '../utils/logger';
import { prisma } from '../config/database-mock';

// Extended Request interface with user data
export interface AuthenticatedRequest extends Request {
  user?: {
    id: string;
    kindeId: string;
    email: string;
    organizationId?: string;
    permissions: string[];
    roles: string[];
  };
}

// Kinde client will be initialized when proper credentials are available
const kinde = null;

// JWT token verification
export async function verifyJwtToken(token: string): Promise<any> {
  try {
    return jwt.verify(token, config.jwt.secret);
  } catch (error) {
    throw new AuthenticationError('Invalid or expired token');
  }
}

// Get user from Kinde
export async function getKindeUser(kindeId: string): Promise<any> {
  try {
    // In a real implementation, this would call Kinde's API
    // For now, we'll simulate the response
    return {
      id: kindeId,
      email: 'user@example.com',
      given_name: 'User',
      family_name: 'Name',
      organizations: []
    };
  } catch (error) {
    logger.error('Failed to get Kinde user:', error);
    throw new AuthenticationError('Failed to verify user');
  }
}

// Authentication middleware
export async function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AuthenticationError('No valid authorization token provided');
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // Verify JWT token
    const decoded = await verifyJwtToken(token);

    // Get user from database
    const user = await prisma.user.findUnique({
      where: { kindeId: decoded.sub },
      include: {
        customerProfile: true,
        driverProfile: true,
        restaurants: true
      }
    });

    if (!user) {
      throw new AuthenticationError('User not found');
    }

    // Attach user to request
    req.user = {
      id: user.id,
      kindeId: user.kindeId,
      email: user.email,
      organizationId: decoded.org_code,
      permissions: decoded.permissions || [],
      roles: decoded.roles || []
    };

    logger.info('User authenticated', {
      userId: user.id,
      email: user.email,
      path: req.path
    });

    next();
  } catch (error) {
    next(error);
  }
}

// Optional authentication middleware (doesn't fail if no token)
export async function optionalAuthMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      await authMiddleware(req, res, next);
    } else {
      next();
    }
  } catch (error) {
    // Log but don't fail
    logger.warn('Optional auth failed:', error);
    next();
  }
}

// Authorization middleware factory
export function requirePermission(permission: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AuthenticationError('Authentication required'));
    }

    if (!req.user.permissions.includes(permission)) {
      return next(new AuthorizationError(`Permission required: ${permission}`));
    }

    next();
  };
}

// Role-based authorization
export function requireRole(role: string) {
  return (req: AuthenticatedRequest, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AuthenticationError('Authentication required'));
    }

    if (!req.user.roles.includes(role)) {
      return next(new AuthorizationError(`Role required: ${role}`));
    }

    next();
  };
}

// Restaurant ownership verification
export async function requireRestaurantOwnership(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AuthenticationError('Authentication required');
    }

    const restaurantId = req.params.restaurantId || req.body.restaurantId;

    if (!restaurantId) {
      throw new AuthorizationError('Restaurant ID required');
    }

    // Check if user owns this restaurant
    const restaurant = await prisma.restaurant.findFirst({
      where: {
        id: restaurantId,
        ownerId: req.user.id
      }
    });

    if (!restaurant) {
      throw new AuthorizationError('Access denied: Restaurant not owned by user');
    }

    next();
  } catch (error) {
    next(error);
  }
}

// Organization membership verification (for multi-tenant support)
export async function requireOrganizationMembership(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> {
  try {
    if (!req.user) {
      throw new AuthenticationError('Authentication required');
    }

    const organizationId = req.params.organizationId || req.user.organizationId;

    if (!organizationId) {
      throw new AuthorizationError('Organization context required');
    }

    // Verify user belongs to organization
    const restaurant = await prisma.restaurant.findFirst({
      where: {
        kindeOrgId: organizationId,
        ownerId: req.user.id
      }
    });

    if (!restaurant) {
      throw new AuthorizationError('Access denied: Not a member of this organization');
    }

    next();
  } catch (error) {
    next(error);
  }
}

// Generate JWT token for user
export function generateToken(user: any): string {
  const payload = {
    sub: user.kindeId,
    email: user.email,
    org_code: user.organizationId,
    permissions: user.permissions || [],
    roles: user.roles || []
  };

  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiry,
    issuer: 'kasi-eats-api',
    audience: 'kasi-eats-client'
  } as jwt.SignOptions);
}

export { kinde };