import express from 'express';
import { filterImage } from './controllers/filterImage.js';
// Init the express application
const app = express();

// Use the the json middleware instead of bodyparser
app.use(express.json());
//Parses incoming requests with a Content-Type: application/x-www-form-urlencoded header — the format used by HTML forms
app.use(express.urlencoded({ extended: true }));

// Root
app.get('/', (req, res) => {
  res.send('Image Processsing Microservice Logis is Ready!');
});

app.get('/filteredimage', filterImage);

app.use((req, res) => {
  res.status(404).json({ message: 'Resource you are looking is not found!' });
});

export default app;
