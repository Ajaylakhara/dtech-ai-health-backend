const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const dns = require('dns');

if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Import Routes
const authRoutes = require('./routes/authRoutes');
const doctorRoutes = require('./routes/doctorRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const patientRoutes = require('./routes/patientRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const notificationRoutes = require('./routes/notificationRoutes');

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.send('Hospital Management System API is running');
});

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });

    console.log('Connected to MongoDB');

    // Seed Admin Account
    try {
      const User = require('./models/User');
      const adminExists = await User.findOne({ email: 'admin.hospital@gmail.com' });
      if (!adminExists) {
        await User.create({
          name: 'Super Admin',
          email: 'admin.hospital@gmail.com',
          password: 'admin_doctor',
          role: 'admin',
        });
        console.log('Admin account seeded successfully');
      }
    } catch (err) {
      console.error('Error seeding admin:', err.message);
    }

    const server = app.listen(PORT, () => {
      console.log(`HMS Server [v1.0.2] - Listening on port ${PORT}`);
      console.log(`JSON Limit: 50MB`);
    });

    server.on('error', (error) => {
      if (error.code === 'EADDRINUSE') {
        console.error(`Port ${PORT} is already in use. Stop the other server or change PORT in .env.`);
      } else {
        console.error('Server startup error:', error.message);
      }

      process.exit(1);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    process.exit(1);
  }
};

startServer();
