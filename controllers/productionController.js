const Production = require('../models/Production');

exports.list = async (req, res, next) => {
  try {
    const { state } = req.query;
    const filter = {};
    if (state) filter.state = state;
    const items = await Production.find(filter).sort({ name: 1 });
    res.json(items);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Production.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Production not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, state, slogan, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Nombre requerido' });
    const exists = await Production.findOne({ name });
    if (exists) return res.status(400).json({ message: 'Productora ya existe' });
    const p = new Production({ name, state, slogan, description });
    await p.save();
    res.status(201).json(p);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, state, slogan, description } = req.body;
    const p = await Production.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Productora not found' });
    p.name = name ?? p.name;
    p.state = state ?? p.state;
    p.slogan = slogan ?? p.slogan;
    p.description = description ?? p.description;
    await p.save();
    res.json(p);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Production.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
