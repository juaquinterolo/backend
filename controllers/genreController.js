const Genre = require('../models/Genre');

exports.list = async (req, res, next) => {
  try {
    const { state } = req.query;
    const filter = {};
    if (state) filter.state = state;
    const genres = await Genre.find(filter).sort({ name: 1 });
    res.json(genres);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const genre = await Genre.findById(req.params.id);
    if (!genre) return res.status(404).json({ message: 'Genre not found' });
    res.json(genre);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description, state } = req.body;
    const exists = await Genre.findOne({ name });
    if (exists) return res.status(400).json({ message: 'Genre name already exists' });
    const genre = new Genre({ name, description, state });
    await genre.save();
    res.status(201).json(genre);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, description, state } = req.body;
    const genre = await Genre.findById(req.params.id);
    if (!genre) return res.status(404).json({ message: 'Genre not found' });
    genre.name = name ?? genre.name;
    genre.description = description ?? genre.description;
    genre.state = state ?? genre.state;
    await genre.save();
    res.json(genre);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    // opción: borrado físico o marcar Inactivo
    await Genre.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};