const mongoose = require('mongoose');

const MediaSchema = new mongoose.Schema({
  serial: { type: String, required: true, unique: true, trim: true },
  title: { type: String, required: true, trim: true },
  synopsis: { type: String, default: '' },
  url: { type: String, required: true, unique: true },
  imageUrl: { type: String, default: '' },
  year: { type: Number },
  genre: { type: mongoose.Schema.Types.ObjectId, ref: 'Genre', required: true },
  director: { type: mongoose.Schema.Types.ObjectId, ref: 'Director', required: true },
  production: { type: mongoose.Schema.Types.ObjectId, ref: 'Production', required: true },
  type: { type: mongoose.Schema.Types.ObjectId, ref: 'Type', required: true }
}, { timestamps: true });

module.exports = mongoose.model('Media', MediaSchema);
