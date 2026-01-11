#!/usr/bin/env node
/**
 * create_admin.js
 * Usage:
 *   node create_admin.js                # uses ADMIN_EMAIL/ADMIN_PASSWORD from .env or defaults
 *   node create_admin.js email pass [username]
 */

require('dotenv').config();
const bcrypt = require('bcrypt');
const { connectDB, sequelize } = require('./db/database');
const User = require('./models/userModel');

async function createOrUpdateAdmin(email, password, username = 'admin') {
  try {
    await connectDB();
    // ensure models are synced (safe no-op if already synced)
    await sequelize.sync();

    const hashed = await bcrypt.hash(password, 10);
    const [user, created] = await User.findOrCreate({
      where: { email },
      defaults: { username, email, password: hashed, role: 'admin' },
    });

    if (!created) {
      // update role and password if necessary
      const updates = {};
      if (user.role !== 'admin') updates.role = 'admin';
      updates.password = hashed;
      if (Object.keys(updates).length) {
        await user.update(updates);
        console.log('Existing user updated to admin and password set:', user.email);
      } else {
        console.log('Admin already exists, password updated:', user.email);
      }
    } else {
      console.log('Admin user created:', user.email);
    }

    process.exit(0);
  } catch (err) {
    console.error('Error creating/promoting admin:', err && err.message ? err.message : err);
    process.exit(1);
  }
}

const [, , argEmail, argPass, argUser] = process.argv;
const email = argEmail || process.env.ADMIN_EMAIL || 'admin@example.com';
const password = argPass || process.env.ADMIN_PASSWORD || 'Admin@1234';
const username = argUser || process.env.ADMIN_USERNAME || 'admin';

createOrUpdateAdmin(email, password, username);
