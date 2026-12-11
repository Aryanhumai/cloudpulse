import { Incident } from '../models/Incident.js';

export function getIncidentSeverity(checkResult) {
  if (checkResult.statusCode == null || checkResult.statusCode >= 500) return 'Critical';
  return 'High';
}

export function isValidIncidentTransition(current, next) {
  return (current === 'Open' && next === 'Investigating')
    || (current === 'Investigating' && next === 'Resolved');
}

export async function openIncidentForFailedCheck(userId, monitor, checkResult) {
  const reason = checkResult.error
    || `Health check returned HTTP ${checkResult.statusCode}`;
  try {
    return await Incident.create({
      user: userId,
      monitor: monitor._id,
      title: `${monitor.name} is unreachable`,
      description: reason,
      severity: getIncidentSeverity(checkResult),
      status: 'Open',
      active: true,
    });
  } catch (error) {
    if (error.code !== 11000) throw error;
    return Incident.findOne({ monitor: monitor._id, active: true });
  }
}
