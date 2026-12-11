import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { Monitor } from '../models/Monitor.js';
import { requireAuth } from '../middleware/auth.js';
import { openIncidentForFailedCheck } from '../services/incidents.js';
import {
  checkEndpoint,
  MonitorUrlError,
  validateMonitorUrl,
} from '../services/health-checker.js';

export const monitorsRouter = Router();
monitorsRouter.use(requireAuth);

const checkLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  keyGenerator: (req) => req.userId,
});

monitorsRouter.get('/', async (req, res, next) => {
  try {
    const monitors = await Monitor.find({ user: req.userId }).sort({ createdAt: -1 });
    return res.json({ monitors });
  } catch (error) {
    return next(error);
  }
});

monitorsRouter.post('/', async (req, res, next) => {
  try {
    const { name, url } = req.body;
    if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 100) {
      return res.status(400).json({ message: 'Name must be between 1 and 100 characters' });
    }
    if (typeof url !== 'string' || url.length > 2048) {
      return res.status(400).json({ message: 'A valid URL is required' });
    }
    if (await Monitor.countDocuments({ user: req.userId }) >= 100) {
      return res.status(409).json({ message: 'A workspace can have up to 100 monitors' });
    }
    const safeUrl = await validateMonitorUrl(url);
    const monitor = await Monitor.create({ user: req.userId, name: name.trim(), url: safeUrl });
    return res.status(201).json({ monitor });
  } catch (error) {
    if (error instanceof MonitorUrlError) {
      return res.status(400).json({ message: error.message });
    }
    return next(error);
  }
});

monitorsRouter.post('/:id/check', checkLimiter, async (req, res, next) => {
  try {
    const monitor = await Monitor.findOne({ _id: req.params.id, user: req.userId });
    if (!monitor) return res.status(404).json({ message: 'Monitor not found' });

    const result = await checkEndpoint(monitor.url);
    Object.assign(monitor, result);
    await monitor.save();
    if (result.status === 'down') {
      await openIncidentForFailedCheck(req.userId, monitor, result);
    }
    return res.json({ monitor });
  } catch (error) {
    return next(error);
  }
});

monitorsRouter.delete('/:id', async (req, res, next) => {
  try {
    const monitor = await Monitor.findOneAndDelete({ _id: req.params.id, user: req.userId });
    if (!monitor) return res.status(404).json({ message: 'Monitor not found' });
    return res.status(204).end();
  } catch (error) {
    return next(error);
  }
});
