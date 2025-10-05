const mongoose = require('mongoose');

const ProductionSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  state: { type: String, enum: ['Activo', 'Inactivo'], default: 'Activo' },
  slogan: { type: String, default: '' },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Production', ProductionSchema);
