const Media = require('../models/Media');
const Genre = require('../models/Genre');
const Director = require('../models/Director');
const Production = require('../models/Production');
const Type = require('../models/Type');

const cloudinary = require('cloudinary').v2;
if (process.env.CLOUDINARY_CLOUD_NAME) {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
  });
}

exports.list = async (req, res, next) => {
  try {
    const items = await Media.find().populate('genre director production type').sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { next(err); }
};

exports.get = async (req, res, next) => {
  try {
    const item = await Media.findById(req.params.id).populate('genre director production type');
    if (!item) return res.status(404).json({ message: 'Media not found' });
    res.json(item);
  } catch (err) { next(err); }
};

exports.create = async (req, res, next) => {
  try {
    const { serial, title, synopsis, url, year, genre, director, production, type } = req.body;
    if (!serial || !title || !url || !genre || !director || !production || !type) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }

    if (await Media.findOne({ serial })) return res.status(400).json({ message: 'Serial ya existe' });
    if (await Media.findOne({ url })) return res.status(400).json({ message: 'URL ya existe' });

    // validar relaciones y estados
    const foundGenre = await Genre.findById(genre);
    if (!foundGenre || foundGenre.state !== 'Activo') return res.status(400).json({ message: 'Género no existe o no está activo' });

    const foundDirector = await Director.findById(director);
    if (!foundDirector || foundDirector.state !== 'Activo') return res.status(400).json({ message: 'Director no existe o no está activo' });

    const foundProduction = await Production.findById(production);
    if (!foundProduction || foundProduction.state !== 'Activo') return res.status(400).json({ message: 'Productora no existe o no está activa' });

    const foundType = await Type.findById(type);
    if (!foundType) return res.status(400).json({ message: 'Tipo no existe' });

    // manejar imagen: si CLOUDINARY configurado, subir; si no, usar req.file.path (local)
    let imageUrl = '';
    if (req.file && cloudinary.config().cloud_name) {
      const result = await cloudinary.uploader.upload(req.file.path, { folder: 'peliculas' });
      imageUrl = result.secure_url;
    } else if (req.file) {
      // ruta pública local
      imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    }

    const media = new Media({ serial, title, synopsis, url, imageUrl, year, genre, director, production, type });
    await media.save();
    res.status(201).json(media);
  } catch (err) { next(err); }
};

exports.update = async (req, res, next) => {
  try {
    const media = await Media.findById(req.params.id);
    if (!media) return res.status(404).json({ message: 'Media not found' });

    const { serial, title, synopsis, url, year, genre, director, production, type } = req.body;

    if (serial && serial !== media.serial && await Media.findOne({ serial })) {
      return res.status(400).json({ message: 'Serial ya existe' });
    }
    if (url && url !== media.url && await Media.findOne({ url })) {
      return res.status(400).json({ message: 'URL ya existe' });
    }

    if (genre) {
      const g = await Genre.findById(genre);
      if (!g || g.state !== 'Activo') return res.status(400).json({ message: 'Género no válido' });
      media.genre = genre;
    }
    if (director) {
      const d = await Director.findById(director);
      if (!d || d.state !== 'Activo') return res.status(400).json({ message: 'Director no válido' });
      media.director = director;
    }
    if (production) {
      const p = await Production.findById(production);
      if (!p || p.state !== 'Activo') return res.status(400).json({ message: 'Productora no válida' });
      media.production = production;
    }
    if (type) {
      const t = await Type.findById(type);
      if (!t) return res.status(400).json({ message: 'Tipo no válido' });
      media.type = type;
    }

    media.serial = serial ?? media.serial;
    media.title = title ?? media.title;
    media.synopsis = synopsis ?? media.synopsis;
    media.url = url ?? media.url;
    media.year = year ?? media.year;

    // imagen nueva si viene
    if (req.file) {
      if (cloudinary.config().cloud_name) {
        const result = await cloudinary.uploader.upload(req.file.path, { folder: 'peliculas' });
        media.imageUrl = result.secure_url;
      } else {
        media.imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
      }
    }

    await media.save();
    res.json(media);
  } catch (err) { next(err); }
};

exports.remove = async (req, res, next) => {
  try {
    await Media.findByIdAndDelete(req.params.id);
    res.json({ message: 'Deleted' });
  } catch (err) { next(err); }
};
