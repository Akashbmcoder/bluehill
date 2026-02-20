const dotenv = require('dotenv');
const { connectDB } = require('../src/config/db');
const User = require('../src/models/User');
const { ROLES } = require('../src/constants/roles');

dotenv.config();

async function seedAdmin() {
  await connectDB();

  const email = (process.env.ADMIN_EMAIL || '').toLowerCase();
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env');
  }

  const exists = await User.findByEmail(email);

  if (exists) {
    console.log(`Admin already exists: ${email}`);
    process.exit(0);
  }

  await User.create({
    name: process.env.ADMIN_NAME || 'Bluehill Admin',
    email,
    password,
    role: ROLES.ADMIN
  });

  console.log(`Admin created: ${email}`);
  process.exit(0);
}

seedAdmin().catch((error) => {
  console.error(error);
  process.exit(1);
});
