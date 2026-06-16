const express = require('express');

const app = express();
const PORT = 3000;

// GET /hello endpoint
app.get('/hello', (req, res) => {
  res.json({ message: 'Hello AI Coding!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
