const jwt = require('jsonwebtoken');

// Middleware para verificar token de admin
function authenticateAdmin(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Token inválido' });
    }
    req.user = user;
    next();
  });
}

// Middleware para obtener o crear device_id
function getDeviceId(req, res, next) {
  // En producción, esto vendría del cliente (fingerprint, localStorage, etc.)
  req.deviceId = req.headers['x-device-id'] || req.ip;
  next();
}

module.exports = {
  authenticateAdmin,
  getDeviceId
};
