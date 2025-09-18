import { Server as HttpServer } from 'http';
import { Server as SocketIOServer, Socket } from 'socket.io';
import { logger } from '../utils/logger';
import { config } from '../config/environment';
import { verifyJwtToken } from '../middleware/auth';

let io: SocketIOServer;

export function setupSocketIO(server: HttpServer): SocketIOServer {
  io = new SocketIOServer(server, {
    cors: {
      origin: config.socketIoOrigins,
      methods: ['GET', 'POST'],
      credentials: true
    },
    transports: ['websocket', 'polling']
  });

  // Authentication middleware for Socket.IO
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token || socket.handshake.headers.authorization?.split(' ')[1];

      if (!token) {
        return next(new Error('Authentication token required'));
      }

      const decoded = await verifyJwtToken(token);
      (socket as any).user = decoded;

      logger.info('Socket.IO user authenticated', {
        userId: decoded.sub,
        socketId: socket.id
      });

      next();
    } catch (error) {
      logger.error('Socket.IO authentication failed:', error);
      next(new Error('Authentication failed'));
    }
  });

  io.on('connection', (socket: Socket) => {
    const user = (socket as any).user;
    logger.info('Socket.IO client connected', {
      socketId: socket.id,
      userId: user?.sub
    });

    // Join user-specific room
    if (user?.sub) {
      socket.join(`user:${user.sub}`);
    }

    // Join organization-specific room for restaurant staff
    if (user?.org_code) {
      socket.join(`org:${user.org_code}`);
    }

    // Handle driver location updates
    socket.on('driver:location:update', (data) => {
      handleDriverLocationUpdate(socket, data);
    });

    // Handle order status updates
    socket.on('order:status:update', (data) => {
      handleOrderStatusUpdate(socket, data);
    });

    // Handle restaurant going online/offline
    socket.on('restaurant:status:update', (data) => {
      handleRestaurantStatusUpdate(socket, data);
    });

    // Handle real-time chat messages
    socket.on('chat:message', (data) => {
      handleChatMessage(socket, data);
    });

    // Handle disconnection
    socket.on('disconnect', (reason) => {
      logger.info('Socket.IO client disconnected', {
        socketId: socket.id,
        userId: user?.sub,
        reason
      });
    });
  });

  logger.info('Socket.IO server initialized');
  return io;
}

// Driver location update handler
function handleDriverLocationUpdate(socket: Socket, data: any) {
  const user = (socket as any).user;

  try {
    const { orderId, latitude, longitude } = data;

    // Validate data
    if (!orderId || !latitude || !longitude) {
      socket.emit('error', { message: 'Invalid location data' });
      return;
    }

    // Broadcast to customer and restaurant
    socket.to(`order:${orderId}`).emit('driver:location', {
      driverId: user.sub,
      latitude,
      longitude,
      timestamp: new Date().toISOString()
    });

    logger.debug('Driver location updated', {
      driverId: user.sub,
      orderId,
      latitude,
      longitude
    });

  } catch (error) {
    logger.error('Error handling driver location update:', error);
    socket.emit('error', { message: 'Failed to update location' });
  }
}

// Order status update handler
function handleOrderStatusUpdate(socket: Socket, data: any) {
  const user = (socket as any).user;

  try {
    const { orderId, status, estimatedTime } = data;

    if (!orderId || !status) {
      socket.emit('error', { message: 'Invalid order data' });
      return;
    }

    // Broadcast to all parties involved in the order
    socket.to(`order:${orderId}`).emit('order:status', {
      orderId,
      status,
      estimatedTime,
      updatedBy: user.sub,
      timestamp: new Date().toISOString()
    });

    logger.info('Order status updated', {
      orderId,
      status,
      updatedBy: user.sub
    });

  } catch (error) {
    logger.error('Error handling order status update:', error);
    socket.emit('error', { message: 'Failed to update order status' });
  }
}

// Restaurant status update handler
function handleRestaurantStatusUpdate(socket: Socket, data: any) {
  const user = (socket as any).user;

  try {
    const { restaurantId, isOnline, estimatedPrepTime } = data;

    if (!restaurantId || typeof isOnline !== 'boolean') {
      socket.emit('error', { message: 'Invalid restaurant data' });
      return;
    }

    // Broadcast to organization members
    if (user.org_code) {
      socket.to(`org:${user.org_code}`).emit('restaurant:status', {
        restaurantId,
        isOnline,
        estimatedPrepTime,
        updatedBy: user.sub,
        timestamp: new Date().toISOString()
      });
    }

    logger.info('Restaurant status updated', {
      restaurantId,
      isOnline,
      updatedBy: user.sub
    });

  } catch (error) {
    logger.error('Error handling restaurant status update:', error);
    socket.emit('error', { message: 'Failed to update restaurant status' });
  }
}

// Chat message handler
function handleChatMessage(socket: Socket, data: any) {
  const user = (socket as any).user;

  try {
    const { orderId, message, type } = data;

    if (!orderId || !message) {
      socket.emit('error', { message: 'Invalid message data' });
      return;
    }

    const chatMessage = {
      orderId,
      message,
      type: type || 'text',
      senderId: user.sub,
      timestamp: new Date().toISOString()
    };

    // Broadcast to order participants
    socket.to(`order:${orderId}`).emit('chat:message', chatMessage);

    logger.debug('Chat message sent', {
      orderId,
      senderId: user.sub,
      type
    });

  } catch (error) {
    logger.error('Error handling chat message:', error);
    socket.emit('error', { message: 'Failed to send message' });
  }
}

// Utility functions for emitting events from other parts of the application

export function emitToUser(userId: string, event: string, data: any) {
  if (io) {
    io.to(`user:${userId}`).emit(event, data);
  }
}

export function emitToOrganization(orgId: string, event: string, data: any) {
  if (io) {
    io.to(`org:${orgId}`).emit(event, data);
  }
}

export function emitToOrder(orderId: string, event: string, data: any) {
  if (io) {
    io.to(`order:${orderId}`).emit(event, data);
  }
}

export function joinOrderRoom(socket: Socket, orderId: string) {
  socket.join(`order:${orderId}`);
}

export function leaveOrderRoom(socket: Socket, orderId: string) {
  socket.leave(`order:${orderId}`);
}

export function getIO(): SocketIOServer | null {
  return io || null;
}

export default getIO;