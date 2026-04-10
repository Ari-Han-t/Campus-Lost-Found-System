import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares help Express read JSON requests and allow frontend access.
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ message: 'Campus Lost & Found API is running' });
});

app.use('/', itemRoutes);

// This middleware handles invalid routes.
app.use((_req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Centralized error handler keeps backend responses consistent.
app.use((error, _req, res, _next) => {
  console.error(error);

  if (error instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({ message: error.message });
  }

  if (error instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: 'Invalid item id' });
  }

  res.status(500).json({ message: 'Something went wrong on the server' });
});

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
};

startServer();
