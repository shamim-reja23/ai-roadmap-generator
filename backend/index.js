import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import roadmapRoutes from './routes/roadmap.route.js';

dotenv.config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());

// test route
app.get('/', (req, res) => {
    res.send('API is running...');
});

app.use('/api/roadmap', roadmapRoutes);

//connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch((err) => console.error('Error connecting to MongoDB:', err));

const port = process.env.PORT || 4000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});