const Director = require('../models/Director');

exports.list = async (req, res, next) => {
  try {
    const { state } = req.query;
    const filter = {};
    if (state) filter.state = state;
    const items = await Director.find(filter).sort({ names: 1 });
    res.json(items);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Director.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Director not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { names, state } = req.body;
    if (!names) return res.status(400).json({ message: 'Nombres requerido' });
    const d = new Director({ names, state });
    await d.save();
    res.status(201).json(d);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const { names, state } = req.body;
    const d = await Director.findById(req.params.id);
    if (!d) return res.status(404).json({ message: 'Director not found' });
    d.names = names ?? d.names;
    d.state = state ?? d.state;
    await d.save();
    res.json(d);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Director.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
