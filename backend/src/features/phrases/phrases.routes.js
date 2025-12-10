const express = require('express');
const phrasesController = require('./phrases.controller');

const router = express.Router();

// GET /api/phrases - Obtener todas las frases (puede filtrar por categoryId en query)
router.get('/', (req, res, next) => phrasesController.getAll(req, res, next));

// GET /api/phrases/:id - Obtener frase por ID
router.get('/:id', (req, res, next) => phrasesController.getById(req, res, next));

module.exports = router;
