require('dotenv').config({ path: __dirname + '/.env' });
const { connectDB, sequelize } = require('./db/database');
const bcrypt = require('bcrypt');
const User = require('./models/userModel');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@example.com';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'Admin@123';
const ADMIN_USERNAME = process.env.ADMIN_USERNAME || 'admin';

(async () => {
  try {
    await connectDB();
    // ensure model is registered
    require('./models/userModel');
    await sequelize.sync();

    let user = await User.findOne({ where: { email: ADMIN_EMAIL } });
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    if (!user) {
      user = await User.create({ username: ADMIN_USERNAME, email: ADMIN_EMAIL, password: hashed, role: 'admin' });
      console.log('Admin user created:', user.email);
    } else {
      await user.update({ password: hashed, role: 'admin', username: ADMIN_USERNAME });
      console.log('Existing user updated to admin and password set:', user.email);
    }
    process.exit(0);
  } catch (err) {
    console.error('Failed to create/admin promote user', err);
    process.exit(1);
  }
})();
