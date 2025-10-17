import mongoose from 'mongoose';
import { env } from '../config/env';

export async function connectMongo(): Promise<void> {
  const uri = env.mongoUri;
  await mongoose.connect(uri);
}
