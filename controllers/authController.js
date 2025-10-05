const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register = async (req, res, next) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y password requeridos' });
    if (await User.findOne({ email })) return res.status(400).json({ message: 'Usuario ya existe' });
    const passwordHash = await bcrypt.hash(password, 10);
    const user = new User({ email, passwordHash, role: role || 'user' });
    await user.save();
    res.status(201).json({ message: 'Usuario creado' });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'Email y password requeridos' });

    // Usuario y token de prueba
    const fakeToken = 'fake-jwt-token';
    const fakeUser = {
      id: 1,
      email,
      name: 'Usuario Demo'
    };

    res.json({
      token: fakeToken,
      user: fakeUser
    });
  } catch (err) {
    next(err);
  }
};