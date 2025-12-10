const express = require('express');
const cors = require('cors');
const db = require('./config/database');
const { errorHandler } = require('./shared/middleware/error.middleware');

// Importar rutas por feature
const scanRoutes = require('./features/scan/scan.routes');
const categoriesRoutes = require('./features/categories/categories.routes');
const phrasesRoutes = require('./features/phrases/phrases.routes');
const adminRoutes = require('./features/admin/admin.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares globales
app.use(cors());
app.use(express.json());

// Conectar a la base de datos
db.connect().then(() => {
  console.log('Base de datos inicializada');
}).catch(err => {
  console.error('Error al inicializar la base de datos:', err);
  process.exit(1);
});

// ===== RUTAS POR FEATURE =====
// Rutas públicas
app.use('/api/scan', scanRoutes);
app.use('/api/categories', categoriesRoutes);
app.use('/api/phrases', phrasesRoutes);

// Rutas protegidas (admin)
app.use('/api/admin', adminRoutes);

// Ruta de prueba
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Servidor funcionando correctamente' });
});

// Middleware de manejo de errores (debe ir al final)
app.use(errorHandler);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📱 API lista para escanear QRs`);
});

// Manejo de cierre graceful
process.on('SIGINT', async () => {
  console.log('\n🛑 Cerrando servidor...');
  await db.close();
  process.exit(0);
});
