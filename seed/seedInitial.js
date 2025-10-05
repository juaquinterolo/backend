require('dotenv').config();
const connectDB = require('../config/db');
const Genre = require('../models/Genre');
const Type = require('../models/Type');
const User = require('../models/User');
const bcrypt = require('bcryptjs');

async function seed() {
  await connectDB();

  const defaultGenres = ['acción','aventura','ciencia ficción','drama','terror'];
  for (const name of defaultGenres) {
    await Genre.updateOne({ name }, { $setOnInsert: { name, state: 'Activo' } }, { upsert: true });
  }

  const defaultTypes = ['serie','película'];
  for (const name of defaultTypes) {
    await Type.updateOne({ name }, { $setOnInsert: { name } }, { upsert: true });
  }

  // crear admin por defecto si no existe
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@example.com';
  const adminPass = process.env.SEED_ADMIN_PASS || 'Admin123!';
  const existing = await User.findOne({ email: adminEmail });
  if (!existing) {
    const passwordHash = await bcrypt.hash(adminPass, 10);
    const admin = new User({ email: adminEmail, passwordHash, role: 'admin' });
    await admin.save();
    console.log(`Admin creado: ${adminEmail} / ${adminPass}`);
  } else {
    console.log('Admin ya existe:', adminEmail);
  }

  console.log('Seed finished');
  process.exit(0);
}

seed().catch(err => { console.error(err); process.exit(1); });
