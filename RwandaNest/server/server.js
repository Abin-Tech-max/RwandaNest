require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ───────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));
app.use(express.static(path.join(__dirname, '../client')));

// ─── Routes ──────────────────────────────────────────────────
const authRoutes         = require('./routes/authRoutes');
const usersRoutes        = require('./routes/usersRoutes');
const hostsRoutes        = require('./routes/hostsRoutes');
const propertiesRoutes   = require('./routes/guesthousesRoutes');
const bookingsRoutes     = require('./routes/bookingsRoutes');
const wishlistRoutes     = require('./routes/wishlistRoutes');
const messagesRoutes     = require('./routes/messagesRoutes');
const notificationsRoutes = require('./routes/notificationsRoutes');
const paymentsRoutes     = require('./routes/paymentsRoutes');
const promotionsRoutes   = require('./routes/promotionsRoutes');

app.use('/api/auth',          authRoutes);
app.use('/api/users',         usersRoutes);
app.use('/api/hosts',         hostsRoutes);
app.use('/api/properties',    propertiesRoutes);
app.use('/api/bookings',      bookingsRoutes);
app.use('/api/wishlist',      wishlistRoutes);
app.use('/api/messages',      messagesRoutes);
app.use('/api/notifications', notificationsRoutes);
app.use('/api/payments',      paymentsRoutes);
app.use('/api/promotions',    promotionsRoutes);

// ─── Serve Frontend ──────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/index.html'));
});

// ─── Error Handler ───────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`🏨 RwandaNest server running on http://localhost:${PORT}`);
});

module.exports = app;
