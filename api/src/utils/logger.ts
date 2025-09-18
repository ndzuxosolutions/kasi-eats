import winston from 'winston';
import { config } from '../config/environment';

// Custom log format
const logFormat = winston.format.printf(({ level, message, timestamp, ...meta }) => {
  const metaStr = Object.keys(meta).length ? JSON.stringify(meta, null, 2) : '';
  return `${timestamp} [${level.toUpperCase()}]: ${message} ${metaStr}`;
});

// Create logger instance
export const logger = winston.createLogger({
  level: config.nodeEnv === 'development' ? 'debug' : 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'kasi-eats-api' },
  transports: [
    // Console output for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        logFormat
      )
    }),

    // File logging for production
    new winston.transports.File({
      filename: 'logs/error.log',
      level: 'error',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    }),

    new winston.transports.File({
      filename: 'logs/combined.log',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
      )
    })
  ]
});

// Request logging middleware compatible format
export const requestLogger = {
  info: (message: string, meta?: any) => logger.info(message, meta),
  error: (message: string, meta?: any) => logger.error(message, meta),
  warn: (message: string, meta?: any) => logger.warn(message, meta),
  debug: (message: string, meta?: any) => logger.debug(message, meta)
};

// Structured logging helpers
export const loggers = {
  auth: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'auth' }),
  restaurant: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'restaurant' }),
  order: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'order' }),
  payment: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'payment' }),
  driver: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'driver' }),
  customer: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'customer' }),
  external: (message: string, meta?: any) => logger.info(message, { ...meta, domain: 'external' })
};

export default logger;