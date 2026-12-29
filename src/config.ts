import dotenv from 'dotenv';

dotenv.config();

const {
  JWT_SECRET: jwtSecret,
  MONGODB_URI: mongoUri,
  PORT,
  CLIENT_URL: clientUrl,
} = process.env;

if (!jwtSecret) {
  throw new Error('JWT_SECRET не указан в .env');
}

if (!mongoUri) {
  throw new Error('MONGODB_URI не указан в .env');
}

if (!clientUrl) {
  throw new Error('CLIENT_URL не указан в .env');
}

export const JWT_SECRET: string = jwtSecret;
export const MONGODB_URI: string = mongoUri;
export const CLIENT_URL: string = clientUrl;

export const SERVER_PORT = Number(PORT) || 3000;
