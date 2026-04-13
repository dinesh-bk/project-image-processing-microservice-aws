import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server is listening on port: ${PORT}`);
  console.log('press CTRL+C to stop server');
});
