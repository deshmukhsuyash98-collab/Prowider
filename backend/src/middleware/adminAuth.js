function requireTestAdmin(req, res, next) {
  const configuredKey = process.env.ADMIN_TEST_KEY || 'prowider-admin-2026';
  const providedKey = req.headers['x-test-admin-key'];

  if (!providedKey || providedKey !== configuredKey) {
    return res.status(403).json({
      error: 'Forbidden: Valid x-test-admin-key header is required for test operations',
    });
  }

  next();
}

module.exports = { requireTestAdmin };
