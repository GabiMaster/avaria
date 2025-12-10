const express = require('express');
const categoriesController = require('./categories.controller');

const router = express.Router();

// GET /api/categories - Obtener todas las categorías (público)
router.get('/', (req, res, next) => categoriesController.getAll(req, res, next));

// GET /api/categories/:id - Obtener categoría por ID
router.get('/:id', (req, res, next) => categoriesController.getById(req, res, next));

module.exports = router;
