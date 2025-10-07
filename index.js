const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Hello from GameShop API!');
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
