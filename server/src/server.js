require('dotenv').config();
const { createApp } = require('./app');
const { connectDB } = require('./config/db');

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();
    const app = createApp();
    app.listen(PORT, () => {
      console.log(`[LUMORA API] Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('[LUMORA API] Failed to start server:', error.message);
    process.exit(1);
  }
}

startServer();
