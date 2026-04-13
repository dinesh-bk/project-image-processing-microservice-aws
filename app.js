import express from 'express';
// Init the express application
import { apiRouter as filterImageRoute } from './routes/filterImageRoute.js';
const app = express();

// Use the the json middleware instead of bodyparser
app.use(express.json());
//Parses incoming requests with a Content-Type: application/x-www-form-urlencoded header — the format used by HTML forms
app.use(express.urlencoded({ extended: true }));

// Root
app.get('/', (req, res) => {
  res.send('Image Processsing Microservice Logic is Ready!');
});

app.use('/', filterImageRoute);

app.use((req, res) => {
  res.status(404).json({ message: 'Resource you are looking is not found!' });
});

export default app;
