const Type = require('../models/Type');

exports.list = async (req, res, next) => {
  try {
    const items = await Type.find().sort({ name: 1 });
    res.json(items);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Type.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Type not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: 'Name requerido' });
    const exists = await Type.findOne({ name });
    if (exists) return res.status(400).json({ message: 'Type ya existe' });
    const t = new Type({ name, description });
    await t.save();
    res.status(201).json(t);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { name, description } = req.body;
    const t = await Type.findById(req.params.id);
    if (!t) return res.status(404).json({ message: 'Type not found' });
    t.name = name ?? t.name;
    t.description = description ?? t.description;
    await t.save();
    res.json(t);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Type.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
