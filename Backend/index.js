require('dotenv').config();
const express = require('express');
const userRoutes = require('./routes/userRoutes');
const { connectDB, sequelize } = require('./db/database');
const bcrypt = require('bcrypt');
const User = require('./models/userModel');
const productRoutes = require('./routes/productRoutes');
const app = express();
const port = process.env.PORT || 3000;
const cors = require('cors');
// Allow frontend origin dynamically in development. In production set FRONTEND_URL in env.
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';
const DEV = process.env.NODE_ENV !== 'production';
app.use(cors({
  origin: DEV ? true : FRONTEND_URL,
  credentials: true,
}));

app.use(express.json());
app.use((req, res, next) => { console.log(req.method, req.url); next(); });
app.use('/api/user', userRoutes);
app.use('/api/products', productRoutes);

app.get('/', (req, res) => {
  res.send('Hello World.!');
});

app.get('/auth/login', (req, res) => {
  res.json({ message: 'Login successful' });
});

// Retry helper for database connection
async function connectWithRetry(retries = 5, delayMs = 3000) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`DB connect attempt ${attempt}/${retries}`);
      await connectDB();
      console.log('Database connected');
      return;
    } catch (err) {
      console.error(`DB connect failed (attempt ${attempt}):`, err.message || err);
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
}

const startServer = async () => {
  try {
    await connectWithRetry();

  // Ensure models are registered before syncing
  require('./models/userModel');
  require('./models/productModel');

    // Sync DB - use alter in development to add missing columns without dropping data
    await sequelize.sync({ alter: true });
    console.log('Sequelize sync complete');

    // Seed admin user from environment variables (development convenience)
    try {
      const adminEmail = process.env.ADMIN_EMAIL;
      const adminPassword = process.env.ADMIN_PASSWORD;
      const adminUsername = process.env.ADMIN_USERNAME || 'admin';
      if (adminEmail && adminPassword) {
        const existing = await User.findOne({ where: { email: adminEmail } });
        if (!existing) {
          const hashed = await bcrypt.hash(adminPassword, 10);
          const created = await User.create({ username: adminUsername, email: adminEmail, password: hashed, role: 'admin' });
          console.log('Admin user created:', created.email);
        } else {
          if (existing.role !== 'admin') {
            await existing.update({ role: 'admin' });
            console.log('Existing user promoted to admin:', existing.email);
          } else {
            console.log('Admin user already exists:', existing.email);
          }
        }
      } else {
        console.log('ADMIN_EMAIL or ADMIN_PASSWORD not set — skipping admin seed');
      }
    } catch (err) {
      console.error('Admin seeding failed:', err);
    }

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
};

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

startServer();