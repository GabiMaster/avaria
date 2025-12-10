const express = require('express');
const scanController = require('./scan.controller');

const router = express.Router();

// POST /api/scan/validate - Validar si el usuario puede escanear
router.post('/validate', (req, res, next) => scanController.validateScan(req, res, next));

// POST /api/scan/reveal - Revelar frase según categoría elegida
router.post('/reveal', (req, res, next) => scanController.revealPhrase(req, res, next));

module.exports = router;
