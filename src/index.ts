import express from 'express';

const HOSTNAME = process.env.APP_HOST;
const PORT = Number(process.env.APP_PORT);

const app = express();

app.get('/', (req, res) => {
  res.send('OK');
});

app.listen(PORT, () => {
  console.log(`Server running at http://${HOSTNAME}:${PORT}/`);
});

