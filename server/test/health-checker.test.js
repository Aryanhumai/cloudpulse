import test from 'node:test';
import assert from 'node:assert/strict';
import { checkEndpoint, validateMonitorUrl } from '../src/services/health-checker.js';

test('rejects unsupported protocols and local destinations', async () => {
  await assert.rejects(validateMonitorUrl('file:///etc/passwd'), /Only HTTP and HTTPS/);
  await assert.rejects(validateMonitorUrl('http://localhost:3000'), /Local addresses/);
  await assert.rejects(validateMonitorUrl('https://user:pass@example.com'), /must not contain credentials/);
  await assert.rejects(validateMonitorUrl('http://127.0.0.1'), /public address/);
  await assert.rejects(validateMonitorUrl('http://[2001:db8::1]'), /public address/);
  await assert.rejects(validateMonitorUrl('http://[2001:2::1]'), /public address/);
  await assert.rejects(validateMonitorUrl('http://[2002:0808:0808::1]'), /public address/);
});

test('records successful response status and elapsed time', async () => {
  const result = await checkEndpoint(
    'https://93.184.216.34',
    async (url, address) => {
      assert.equal(url.protocol, 'https:');
      assert.equal(address, '93.184.216.34');
      return { status: 204 };
    },
  );

  assert.equal(result.status, 'up');
  assert.equal(result.statusCode, 204);
  assert.equal(typeof result.responseTime, 'number');
  assert.ok(result.lastChecked instanceof Date);
});

test('records unsuccessful HTTP responses as down', async () => {
  const result = await checkEndpoint('https://93.184.216.34', async () => ({ status: 503 }));
  assert.equal(result.status, 'down');
  assert.equal(result.statusCode, 503);
});

test('reports network errors without losing check metadata', async () => {
  const result = await checkEndpoint(
    'https://93.184.216.34',
    async () => {
      throw new Error('network detail');
    },
  );
  assert.equal(result.status, 'down');
  assert.equal(result.statusCode, null);
  assert.equal(result.error, 'Endpoint request failed');
  assert.ok(result.lastChecked instanceof Date);
});
