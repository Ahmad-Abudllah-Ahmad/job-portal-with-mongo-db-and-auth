const app = require('./app');
const { connectDB } = require('./config/db');
require('dotenv').config();

const port = process.env.PORT || 3000;

async function startServer() {
  try {
    // Connect to Database
    await connectDB();

    // Start Listening
    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
  }
}

startServer();
