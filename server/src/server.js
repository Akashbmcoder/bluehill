const dotenv = require('dotenv');
const { connectDB } = require('./config/db');

dotenv.config();
const app = require('./app');

const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`API running on port ${PORT}`);
    });
  } catch (error) {
    console.error('[Startup] Server failed to boot:', error.message);
    process.exit(1);
  }
})();
