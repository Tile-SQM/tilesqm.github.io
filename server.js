// simple express server to serve the static tile calculator files
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// serve static assets from the current directory
app.use(express.static(path.join(__dirname)));

// fallback to index.html for single-page use
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Tile Calculator site is running at http://localhost:${PORT}`);
});