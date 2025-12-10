// Middleware simple para autenticación de admin
// En producción deberías usar JWT o similar
const authMiddleware = (req, res, next) => {
  const adminKey = req.headers['x-admin-key'];
  
  // Por simplicidad, usamos una clave estática
  // En producción: usar variables de entorno y JWT
  if (adminKey === 'admin-secret-key-2025') {
    next();
  } else {
    res.status(401).json({ error: 'No autorizado' });
  }
};

module.exports = { authMiddleware };
