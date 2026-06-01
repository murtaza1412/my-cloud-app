const express = require('express');
const os = require('os');
const app = express();
let visitors = 0;

app.get('/', (req, res) => {
  visitors++;
  res.send(`
    <h1>My Cloud App</h1>
    <p>Time: ${new Date().toISOString()}</p>
    <p>Container: ${os.hostname()}</p>
    <p>Visitors: ${visitors}</p>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000, () => console.log('Running!'));