import dotenv from 'dotenv';
dotenv.config();

function parseOfficeLocations(input?: string): string[] {
  if (!input) return ['Karachi Head Office'];
  try {
    const parsed = JSON.parse(input);
    return Array.isArray(parsed) ? parsed : ['Karachi Head Office'];
  } catch {
    return ['Karachi Head Office'];
  }
}

export const env = {
  port: Number(process.env.PORT || 4000),
  mongoUri: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/saylani_qarze_hasana',
  jwtSecret: process.env.JWT_SECRET || 'dev-secret',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  smtpHost: process.env.SMTP_HOST || '',
  smtpPort: Number(process.env.SMTP_PORT || 587),
  smtpUser: process.env.SMTP_USER || '',
  smtpPass: process.env.SMTP_PASS || '',
  officeLocations: parseOfficeLocations(process.env.OFFICE_LOCATIONS)
};
