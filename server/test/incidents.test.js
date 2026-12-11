import test from 'node:test';
import assert from 'node:assert/strict';
import { Incident } from '../src/models/Incident.js';
import {
  getIncidentSeverity,
  isValidIncidentTransition,
} from '../src/services/incidents.js';

test('classifies unreachable and server-error checks as critical incidents', () => {
  assert.equal(getIncidentSeverity({ statusCode: null }), 'Critical');
  assert.equal(getIncidentSeverity({ statusCode: 503 }), 'Critical');
});

test('classifies other failed HTTP checks as high severity', () => {
  assert.equal(getIncidentSeverity({ statusCode: 404 }), 'High');
});

test('allows only the forward incident status transitions', () => {
  assert.equal(isValidIncidentTransition('Open', 'Investigating'), true);
  assert.equal(isValidIncidentTransition('Investigating', 'Resolved'), true);
  assert.equal(isValidIncidentTransition('Open', 'Resolved'), false);
  assert.equal(isValidIncidentTransition('Resolved', 'Investigating'), false);
});

test('validates incident status and severity values', () => {
  const incident = new Incident({
    user: '507f1f77bcf86cd799439011',
    monitor: '507f1f77bcf86cd799439012',
    title: 'API is unreachable',
    severity: 'Critical',
  });
  assert.equal(incident.validateSync(), undefined);
  incident.status = 'Unknown';
  assert.ok(incident.validateSync().errors.status);
});
