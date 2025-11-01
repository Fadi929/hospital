const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  medicalHistory: { type: String, default: '' },
  contact: { type: String, required: true },
  admitted: { type: Boolean, default: true },
});

module.exports = mongoose.model('Patient', patientSchema);
