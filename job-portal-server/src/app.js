const express = require('express');
const cors = require('cors');
const jobRoutes = require('./routes/jobRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:3000", "https://mern-job-portal-website.vercel.app"],
  methods: ["POST", "GET", "PATCH", "DELETE"],
  credentials: true
}));

// Routes
app.get('/', (req, res) => {
  res.send('Hello Developer! Job Portal API is running.');
});

app.use('/', jobRoutes);
app.use('/auth', authRoutes);

module.exports = app;
