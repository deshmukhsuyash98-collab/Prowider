const mongoose = require('mongoose');

let supportsTransactions = false;

async function connectDB(uri) {
  await mongoose.connect(uri);
  try {
    const admin = mongoose.connection.db.admin();
    const hello = await admin.command({ hello: 1 });
    supportsTransactions = Boolean(hello.setName || hello.msg === 'isdbgrid');
  } catch {
    supportsTransactions = false;
  }
  console.log(
    `MongoDB connected (transactions ${supportsTransactions ? 'enabled' : 'standalone fallback'})`
  );
}

function canUseTransactions() {
  return supportsTransactions;
}

module.exports = { connectDB, canUseTransactions };
