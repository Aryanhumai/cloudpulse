import { lookup } from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import { isIP } from 'node:net';
import ipaddr from 'ipaddr.js';

export class MonitorUrlError extends Error {}

const isPublicAddress = (address) => {
  if (!isIP(address)) return false;
  try {
    return ipaddr.process(address).range() === 'unicast';
  } catch {
    return false;
  }
};

async function resolvePublicUrl(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    throw new MonitorUrlError('Enter a valid URL');
  }

  if (!['http:', 'https:'].includes(url.protocol)) {
    throw new MonitorUrlError('Only HTTP and HTTPS URLs are supported');
  }
  if (url.username || url.password) {
    throw new MonitorUrlError('URLs must not contain credentials');
  }
  if (url.hostname === 'localhost' || url.hostname.endsWith('.localhost')) {
    throw new MonitorUrlError('Local addresses cannot be monitored');
  }

  const addresses = isIP(url.hostname)
    ? [{ address: url.hostname }]
    : await lookup(url.hostname, { all: true }).catch(() => []);
  if (!addresses.length || addresses.some(({ address }) => !isPublicAddress(address))) {
    throw new MonitorUrlError('The URL must resolve to a public address');
  }

  return { url, address: addresses[0].address };
}

export async function validateMonitorUrl(value) {
  const { url } = await resolvePublicUrl(value);
  return url.toString();
}

function requestPinned(url, address) {
  const requester = url.protocol === 'https:' ? https : http;
  const family = isIP(address);
  return new Promise((resolve, reject) => {
    const request = requester.request(
      url,
      {
        method: 'HEAD',
        lookup: (_hostname, options, callback) => {
          if (options?.all) callback(null, [{ address, family }]);
          else callback(null, address, family);
        },
      },
      (response) => {
        response.resume();
        resolve({ status: response.statusCode });
      },
    );
    request.setTimeout(8000, () => {
      const error = new Error('Request timed out');
      error.code = 'ETIMEDOUT';
      request.destroy(error);
    });
    request.on('error', reject);
    request.end();
  });
}

export async function checkEndpoint(value, requestImpl = requestPinned) {
  const { url, address } = await resolvePublicUrl(value);
  const startedAt = performance.now();

  try {
    const response = await requestImpl(url, address);
    const responseTime = Math.round(performance.now() - startedAt);
    return {
      status: response.status >= 200 && response.status < 400 ? 'up' : 'down',
      statusCode: response.status,
      responseTime,
      lastChecked: new Date(),
    };
  } catch (error) {
    return {
      status: 'down',
      statusCode: null,
      responseTime: Math.round(performance.now() - startedAt),
      lastChecked: new Date(),
      error: error.code === 'ETIMEDOUT' ? 'Request timed out' : 'Endpoint request failed',
    };
  }
}
