import { Router } from 'express';
import { Incident } from '../models/Incident.js';
import { requireAuth } from '../middleware/auth.js';
import { isValidIncidentTransition } from '../services/incidents.js';

export const incidentsRouter = Router();
incidentsRouter.use(requireAuth);

const incidentStatuses = ['Open', 'Investigating', 'Resolved'];
const incidentSeverities = ['Critical', 'High', 'Medium', 'Low'];

incidentsRouter.get('/', async (req, res, next) => {
  try {
    const filter = { user: req.userId };
    if (req.query.status) {
      if (!incidentStatuses.includes(req.query.status)) {
        return res.status(400).json({ message: 'Invalid incident status filter' });
      }
      filter.status = req.query.status;
    }
    if (req.query.severity) {
      if (!incidentSeverities.includes(req.query.severity)) {
        return res.status(400).json({ message: 'Invalid incident severity filter' });
      }
      filter.severity = req.query.severity;
    }
    const incidents = await Incident.find(filter)
      .populate('monitor', 'name url status')
      .sort({ createdAt: -1 });
    return res.json({ incidents });
  } catch (error) {
    return next(error);
  }
});

incidentsRouter.patch('/:id', async (req, res, next) => {
  try {
    const { status, note } = req.body;
    if (!incidentStatuses.includes(status)) {
      return res.status(400).json({ message: 'A valid incident status is required' });
    }
    if (note !== undefined && (typeof note !== 'string' || note.trim().length > 2000)) {
      return res.status(400).json({ message: 'Triage notes must be 2000 characters or fewer' });
    }

    const incident = await Incident.findOne({ _id: req.params.id, user: req.userId });
    if (!incident) return res.status(404).json({ message: 'Incident not found' });
    if (!isValidIncidentTransition(incident.status, status)) {
      return res.status(409).json({ message: `Cannot move an incident from ${incident.status} to ${status}` });
    }

    incident.status = status;
    if (status === 'Resolved') incident.active = false;
    if (note?.trim()) incident.notes.push({ text: note.trim(), author: req.userId });
    await incident.save();
    await incident.populate('monitor', 'name url status');
    return res.json({ incident });
  } catch (error) {
    return next(error);
  }
});
