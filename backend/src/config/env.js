const dotenv = require('dotenv');
dotenv.config();

const env = {
  port: process.env.PORT || 4000,
  clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  cloudinaryUrl: process.env.CLOUDINARY_URL,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME,
    apiKey: process.env.CLOUDINARY_API_KEY,
    apiSecret: process.env.CLOUDINARY_API_SECRET,
  },
  gcp: {
    projectId: process.env.GCP_PROJECT_ID,
    location: process.env.GCP_LOCATION || 'us-central1',
    geminiModel: process.env.VERTEX_GEMINI_MODEL || 'gemini-1.5-flash-002',
  },
  googleApplicationCredentials: process.env.GOOGLE_APPLICATION_CREDENTIALS,
  geminiMock: (process.env.GEMINI_MOCK || 'false').toLowerCase() === 'true',
};

module.exports = env;
