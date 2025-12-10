const express = require('express');
const { authMiddleware } = require('../../shared/middleware/auth.middleware');
const categoriesController = require('../categories/categories.controller');
const phrasesController = require('../phrases/phrases.controller');

const router = express.Router();

// Todas las rutas de admin requieren autenticación
router.use(authMiddleware);

// ===== GESTIÓN DE CATEGORÍAS =====
// POST /api/admin/categories - Crear categoría
router.post('/categories', (req, res, next) => categoriesController.create(req, res, next));

// PUT /api/admin/categories/:id - Actualizar categoría
router.put('/categories/:id', (req, res, next) => categoriesController.update(req, res, next));

// DELETE /api/admin/categories/:id - Eliminar categoría
router.delete('/categories/:id', (req, res, next) => categoriesController.delete(req, res, next));

// ===== GESTIÓN DE FRASES =====
// POST /api/admin/phrases - Crear frase
router.post('/phrases', (req, res, next) => phrasesController.create(req, res, next));

// PUT /api/admin/phrases/:id - Actualizar frase
router.put('/phrases/:id', (req, res, next) => phrasesController.update(req, res, next));

// DELETE /api/admin/phrases/:id - Eliminar frase
router.delete('/phrases/:id', (req, res, next) => phrasesController.delete(req, res, next));

module.exports = router;
