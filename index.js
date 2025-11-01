const express = require('express');
const mongoose = require('mongoose');
const patientRoutes = require('./routes/patientRoutes');
const app = express();
const port = 3010;

app.use(express.json());
app.use('/patients', patientRoutes);

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/hospitalDB')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
