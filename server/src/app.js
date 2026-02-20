const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/authRoutes');
const publicRoutes = require('./routes/publicRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');

const app = express();

const clientUrlEnv = process.env.CLIENT_URL || '';
const clientUrlsEnv = process.env.CLIENT_URLS || '';
const configuredOrigins = [
  ...clientUrlEnv.split(','),
  ...clientUrlsEnv.split(',')
]
  .map((item) => item.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow server-to-server tools (no browser origin header).
      if (!origin) {
        return callback(null, true);
      }

      const isConfigured = configuredOrigins.includes(origin);
      const isLocalhostDev =
        process.env.NODE_ENV !== 'production' && /^http:\/\/localhost:\d+$/.test(origin);

      if (isConfigured || isLocalhostDev) {
        return callback(null, true);
      }

      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
    credentials: true
  })
);
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, message: 'Bluehill API healthy' });
});

app.use('/api/auth', authRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/admin', adminRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
