const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Conectado a MongoDB'))
  .catch(err => console.error('Error:', err));
app.use('/api/estudiantes', require('./routes/estudiantes'));
app.listen(process.env.PORT, () => {
  console.log('Servidor corriendo en http://localhost:' + process.env.PORT);
});
