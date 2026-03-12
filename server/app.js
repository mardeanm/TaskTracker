// Example code for app.js
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World! This is my Node API.');
});

app.listen(port, () => {
  console.log(`API listening at http://localhost:${port}`);
});
