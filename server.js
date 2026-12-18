
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

const studentRoutes = require('./routes/students');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Student Management REST API is running!');
});

app.use('/api/students', studentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
