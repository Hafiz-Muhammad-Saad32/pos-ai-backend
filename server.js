require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const posRoutes = require('./routes/pos');

const app = express();
app.use(express.json()); 

// Connect to MongoDB
connectDB();

// All POS/AI webhook routes live under /api
app.use('/api', posRoutes);

app.get('/', (req, res) => {
  res.send('POS AI backend is running ✅');
});

const PORT = process.env.PORT || 9000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
