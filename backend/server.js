require('dotenv').config();
const express = require('express');
const cors = require('cors');
const publicRoutes = require('./routes/public');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Log de requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Rutas
app.use('/api', publicRoutes);
app.use('/api/admin', adminRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ 
    message: 'API de QR Phrases funcionando',
    endpoints: {
      public: [
        'GET /api/categories',
        'GET /api/check-scan/:qrCode',
        'POST /api/reveal',
        'POST /api/generate-qr'
      ],
      admin: [
        'POST /api/admin/login',
        'GET /api/admin/categories',
        'POST /api/admin/categories',
        'PUT /api/admin/categories/:id',
        'DELETE /api/admin/categories/:id',
        'GET /api/admin/phrases',
        'POST /api/admin/phrases',
        'PUT /api/admin/phrases/:id',
        'DELETE /api/admin/phrases/:id',
        'GET /api/admin/stats'
      ]
    }
  });
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Algo salió mal!' });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📊 Base de datos: database.db`);
  console.log(`👤 Admin usuario: ${process.env.ADMIN_USERNAME || 'admin'}`);
  console.log(`🔑 Admin password: ${process.env.ADMIN_PASSWORD || 'admin123'}`);
});
