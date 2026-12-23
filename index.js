const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello from Git and Docker!');
});

app.listen(3000, '0.0.0.0', () => {
  console.log('Server running on port 3000');
});
