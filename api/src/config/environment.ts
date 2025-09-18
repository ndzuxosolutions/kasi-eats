import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

export const config = {
  // Server
  nodeEnv: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
  webBaseUrl: process.env.WEB_BASE_URL || 'http://localhost:3001',

  // Database
  databaseUrl: process.env.DATABASE_URL || 'postgresql://postgres:password123@localhost:5432/kasi_eats',

  // Redis
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',

  // Authentication
  kinde: {
    domain: process.env.KINDE_DOMAIN || '',
    clientId: process.env.KINDE_CLIENT_ID || '',
    clientSecret: process.env.KINDE_CLIENT_SECRET || '',
    m2mClientId: process.env.KINDE_M2M_CLIENT_ID || '',
    m2mClientSecret: process.env.KINDE_M2M_CLIENT_SECRET || ''
  },

  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'dev_secret_key_change_this_in_production_12345',
    expiry: process.env.JWT_EXPIRY || '7d'
  },

  // External APIs
  googleMapsApiKey: process.env.GOOGLE_MAPS_API_KEY || '',
  what3wordsApiKey: process.env.WHAT3WORDS_API_KEY || '',

  // Payment Providers
  payfast: {
    merchantId: process.env.PAYFAST_MERCHANT_ID || '',
    merchantKey: process.env.PAYFAST_MERCHANT_KEY || '',
    passphrase: process.env.PAYFAST_PASSPHRASE || '',
    sandbox: process.env.PAYFAST_SANDBOX === 'true'
  },

  peach: {
    entityId: process.env.PEACH_ENTITY_ID || '',
    accessToken: process.env.PEACH_ACCESS_TOKEN || '',
    sandbox: process.env.PEACH_SANDBOX === 'true'
  },

  // SMS Provider
  twilio: {
    accountSid: process.env.TWILIO_ACCOUNT_SID || '',
    authToken: process.env.TWILIO_AUTH_TOKEN || '',
    phoneNumber: process.env.TWILIO_PHONE_NUMBER || ''
  },

  // File Storage
  aws: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    bucketName: process.env.AWS_BUCKET_NAME || 'kasi-eats-assets',
    region: process.env.AWS_REGION || 'af-south-1'
  },

  // Monitoring
  sentryDsn: process.env.SENTRY_DSN || '',

  // Socket.IO
  socketIoOrigins: process.env.SOCKET_IO_ORIGINS?.split(',') || [
    'http://localhost:3001',
    'http://localhost:3002',
    'https://app.kasieats.co.za'
  ]
};

// Validate required environment variables
const requiredEnvVars = [
  'DATABASE_URL'
];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

export default config;