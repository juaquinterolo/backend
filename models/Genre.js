const mongoose = require('mongoose');

const GenreSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true, trim: true },
  state: { type: String, enum: ['Activo', 'Inactivo'], default: 'Activo' },
  description: { type: String, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('Genre', GenreSchema);
