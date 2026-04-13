import express from 'express';
import { filterImage } from '../controllers/filterImage.js';

export const apiRouter = express.Router();

apiRouter.get('/filteredimage', filterImage);
