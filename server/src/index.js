import mongoose from 'mongoose';
import { app } from './app.js';
import { config } from './config.js';

try {
  await mongoose.connect(config.mongoUri);
  app.listen(config.port, () => {
    console.log(`CloudPulse API listening on port ${config.port}`);
  });
} catch (error) {
  console.error('Unable to connect to MongoDB:', error.message);
  process.exitCode = 1;
}
