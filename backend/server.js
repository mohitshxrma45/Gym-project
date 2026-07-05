const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const exerciseRoutes = require('./routes/exercises');
const progressRoutes = require('./routes/progress');
const mealRoutes = require('./routes/meals');
const planRoutes = require('./routes/plans');
const chatRoutes = require('./routes/chat');
const adminRoutes = require('./routes/admin');
const errorHandler = require('./middleware/errorHandler');
require('express-async-errors');

dotenv.config();
const app = express();

connectDB();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/exercises', exerciseRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/meals', mealRoutes);
app.use('/api/plans', planRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);

app.get('/', (req, res) => {
  res.send({ status: 'FitAI Coach backend is running' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`FitAI Coach backend listening on port ${PORT}`);
});
