require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./middleware/logger');
const courseRoutes = require('./routes/courses');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(logger);

app.use('/', courseRoutes);

app.get('/', (req, res) => {
    res.status(200).json({ message: 'Course Enrollment API is running' });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Not Found', message: 'The requested resource was not found' });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
