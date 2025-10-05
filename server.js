import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';

import authRoutes from './routes/authRoutes.js';
import genreRoutes from './routes/genreRoutes.js';
import directorRoutes from './routes/directorRoutes.js';
import productionRoutes from './routes/productionRoutes.js';
import typeRoutes from './routes/typeRoutes.js';
import mediaRoutes from './routes/mediaRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.use('/uploads', express.static('uploads'));

app.use('/api/auth', authRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/directors', directorRoutes);
app.use('/api/productions', productionRoutes);
app.use('/api/types', typeRoutes);
app.use('/api/media', mediaRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor backend corriendo en puerto ${PORT}`));