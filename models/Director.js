const mongoose = require('mongoose');

const DirectorSchema = new mongoose.Schema({
  names: { type: String, required: true, trim: true },
  state: { type: String, enum: ['Activo', 'Inactivo'], default: 'Activo' }
}, { timestamps: true });

module.exports = mongoose.model('Director', DirectorSchema);
