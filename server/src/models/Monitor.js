import mongoose from 'mongoose';

const monitorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
    url: { type: String, required: true, maxlength: 2048 },
    status: {
      type: String,
      enum: ['unknown', 'up', 'down'],
      default: 'unknown',
    },
    statusCode: { type: Number, default: null },
    responseTime: { type: Number, default: null },
    lastChecked: { type: Date, default: null },
  },
  { timestamps: true },
);

export const Monitor = mongoose.model('Monitor', monitorSchema);
