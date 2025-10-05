const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.verifyToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: 'No token provided' });
  const token = auth.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token inválido' });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (err) {
    return res.status(401).json({ message: 'Token inválido' });
  }
};


exports.verifyAdmin = async (req, res, next) => {
  try {
    exports.verifyToken(req, res, async () => {
      const user = await User.findById(req.user.id);
      if (!user || user.role !== 'admin') return res.status(403).json({ message: 'Admin only' });
      next();
    });

  } catch (err) {
    next(err);
  }
};