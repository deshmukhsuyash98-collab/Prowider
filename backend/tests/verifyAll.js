const assert = require('assert');
const crypto = require('crypto');

const BASE = 'http://127.0.0.1:5000/api';
const ADMIN_KEY = process.env.ADMIN_TEST_KEY || 'prowider-admin-2026';
const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET || 'prowider_webhook_secret_2026';

async function api(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  });
  const data = await res.json().catch(() => ({}));
  return { status: res.status, data };
}

function sign(body) {
  return crypto.createHmac('sha256', WEBHOOK_SECRET).update(JSON.stringify(body)).digest('hex');
}

async function run() {
  console.log('1. Checking health & initial seed...');
  const health = await api('/health');
  assert.strictEqual(health.status, 200);
  assert.strictEqual(health.data.dbState, 'connected');

  const provRes = await api('/providers?limit=1');
  assert.strictEqual(provRes.data.providers.length, 8);

  console.log('2. Testing duplicate enquiry rule...');
  const s1 = await api('/leads', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'Alice',
      mobileNumber: '9999999999',
      city: 'Delhi',
      serviceCode: 'service-1',
      description: 'Need Service 1',
    }),
  });
  assert.strictEqual(s1.status, 201);
  assert.strictEqual(s1.data.allocated, true);
  assert.strictEqual(s1.data.assignments.length, 3);
  assert(s1.data.assignments.some((a) => a.providerCode === 'provider-1'));

  const s2 = await api('/leads', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'Alice',
      mobileNumber: '9999999999',
      city: 'Delhi',
      serviceCode: 'service-2',
      description: 'Need Service 2',
    }),
  });
  assert.strictEqual(s2.status, 201);
  assert.strictEqual(s2.data.allocated, true);
  assert(s2.data.assignments.some((a) => a.providerCode === 'provider-5'));

  const dup = await api('/leads', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'Alice',
      mobileNumber: '9999999999',
      city: 'Delhi',
      serviceCode: 'service-1',
      description: 'Duplicate Service 1',
    }),
  });
  assert.strictEqual(dup.status, 409);

  console.log('3. Testing Service 3 mandatory providers (1 & 4)...');
  const s3 = await api('/leads', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'Bob',
      mobileNumber: '8888888888',
      city: 'Pune',
      serviceCode: 'service-3',
      description: 'Need Service 3',
    }),
  });
  assert.strictEqual(s3.status, 201);
  assert.strictEqual(s3.data.allocated, true);
  const s3Codes = s3.data.assignments.map((a) => a.providerCode);
  assert(s3Codes.includes('provider-1') && s3Codes.includes('provider-4'));

  console.log('4. Testing 20 simultaneous requests & quota enforcement...');
  const batch = Array.from({ length: 20 }, (_, i) =>
    api('/leads', {
      method: 'POST',
      body: JSON.stringify({
        customerName: `Concurrent ${i}`,
        mobileNumber: String(7000000000 + i),
        city: 'Mumbai',
        serviceCode: 'service-1',
        description: `Concurrent load test ${i}`,
      }),
    })
  );
  const batchRes = await Promise.all(batch);
  assert(batchRes.every((r) => r.status === 201));
  const allocatedCount = batchRes.filter((r) => r.data.allocated).length;
  const pendingCount = batchRes.filter((r) => !r.data.allocated).length;
  assert.strictEqual(allocatedCount, 8);
  assert.strictEqual(pendingCount, 12);

  const afterBatch = await api('/providers?limit=1');
  for (const p of afterBatch.data.providers) {
    assert(p.leadsUsed <= p.monthlyQuota, `${p.code} exceeded quota!`);
  }

  console.log('5. Testing subscription & webhook security...');
  const sub = await api('/subscribe', {
    method: 'POST',
    body: JSON.stringify({ providerCode: 'provider-1' }),
  });
  assert.strictEqual(sub.status, 201);
  const orderId = sub.data.payment.gatewayOrderId;

  const badSig = await api('/webhook/payment-success', {
    method: 'POST',
    headers: { 'x-webhook-signature': 'tampered' },
    body: JSON.stringify({ eventId: 'evt_bad', gatewayOrderId: orderId, status: 'success' }),
  });
  assert.strictEqual(badSig.status, 401);

  const goodPayload = { eventId: `evt_ok_${Date.now()}`, gatewayOrderId: orderId, status: 'success' };
  const okHook = await api('/webhook/payment-success', {
    method: 'POST',
    headers: { 'x-webhook-signature': sign(goodPayload) },
    body: JSON.stringify(goodPayload),
  });
  assert.strictEqual(okHook.status, 200);
  assert.strictEqual(okHook.data.activated, true);
  assert.strictEqual(okHook.data.provider.leadsUsed, 0);

  const dupHook = await api('/webhook/payment-success', {
    method: 'POST',
    headers: { 'x-webhook-signature': sign(goodPayload) },
    body: JSON.stringify(goodPayload),
  });
  assert.strictEqual(dupHook.status, 200);
  assert.strictEqual(dupHook.data.duplicate, true);

  console.log('6. Testing notification failure & retry...');
  const failLead = await api('/leads', {
    method: 'POST',
    body: JSON.stringify({
      customerName: 'NotifTest',
      mobileNumber: '6666666666',
      city: 'Chennai',
      serviceCode: 'service-1',
      description: 'Test notification retry',
      simulateNotificationFailure: true,
    }),
  });
  assert.strictEqual(failLead.status, 201);
  const failedLog = failLead.data.notifications.find((n) => n.status === 'failed');
  assert(failedLog, 'Expected one failed notification log');

  const retryRes = await api(`/notifications/${failedLog._id}/retry`, { method: 'POST' });
  assert.strictEqual(retryRes.status, 200);
  assert.strictEqual(retryRes.data.notification.status, 'sent');
  assert.strictEqual(retryRes.data.notification.attempts, 2);

  console.log('ALL INTEGRATION TESTS PASSED!');
}

run().catch((err) => {
  console.error('TEST FAILED:', err);
  process.exit(1);
});
