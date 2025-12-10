const express = require('express');
const db = require('./database');
const { getDeviceId } = require('./middleware');
const { v4: uuidv4 } = require('uuid');

const router = express.Router();

// Obtener todas las categorías
router.get('/categories', (req, res) => {
  try {
    const categories = db.prepare('SELECT * FROM categories ORDER BY name').all();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Verificar si un QR ya fue escaneado por este dispositivo
router.get('/check-scan/:qrCode', getDeviceId, (req, res) => {
  try {
    const { qrCode } = req.params;
    const deviceId = req.deviceId;

    // Buscar o crear el código QR
    let qr = db.prepare('SELECT id FROM qr_codes WHERE code = ?').get(qrCode);
    
    if (!qr) {
      // Si el QR no existe, crear uno nuevo
      const insert = db.prepare('INSERT INTO qr_codes (code) VALUES (?)');
      const result = insert.run(qrCode);
      qr = { id: result.lastInsertRowid };
    }

    // Verificar si este dispositivo ya escaneó este QR
    const scan = db.prepare(`
      SELECT s.*, c.name as category_name, p.content as phrase
      FROM scans s
      JOIN categories c ON s.category_id = c.id
      JOIN phrases p ON s.phrase_id = p.id
      WHERE s.qr_code_id = ? AND s.device_id = ?
    `).get(qr.id, deviceId);

    if (scan) {
      res.json({ 
        alreadyScanned: true, 
        scan: {
          category: scan.category_name,
          phrase: scan.phrase,
          scannedAt: scan.scanned_at
        }
      });
    } else {
      res.json({ 
        alreadyScanned: false,
        qrId: qr.id
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Revelar una frase al escanear un QR
router.post('/reveal', getDeviceId, (req, res) => {
  try {
    const { qrCode, categoryId } = req.body;
    const deviceId = req.deviceId;

    if (!qrCode || !categoryId) {
      return res.status(400).json({ error: 'Faltan parámetros requeridos' });
    }

    // Buscar el código QR
    let qr = db.prepare('SELECT id FROM qr_codes WHERE code = ?').get(qrCode);
    
    if (!qr) {
      // Si el QR no existe, crear uno nuevo
      const insert = db.prepare('INSERT INTO qr_codes (code) VALUES (?)');
      const result = insert.run(qrCode);
      qr = { id: result.lastInsertRowid };
    }

    // Verificar si ya fue escaneado por este dispositivo
    const existingScan = db.prepare(
      'SELECT id FROM scans WHERE qr_code_id = ? AND device_id = ?'
    ).get(qr.id, deviceId);

    if (existingScan) {
      return res.status(409).json({ error: 'Ya escaneaste este código QR' });
    }

    // Obtener una frase aleatoria de la categoría seleccionada
    const phrase = db.prepare(`
      SELECT * FROM phrases 
      WHERE category_id = ? 
      ORDER BY RANDOM() 
      LIMIT 1
    `).get(categoryId);

    if (!phrase) {
      return res.status(404).json({ error: 'No hay frases disponibles en esta categoría' });
    }

    // Registrar el escaneo
    const insertScan = db.prepare(`
      INSERT INTO scans (qr_code_id, device_id, category_id, phrase_id)
      VALUES (?, ?, ?, ?)
    `);
    insertScan.run(qr.id, deviceId, categoryId, phrase.id);

    // Obtener información de la categoría
    const category = db.prepare('SELECT * FROM categories WHERE id = ?').get(categoryId);

    res.json({
      success: true,
      phrase: phrase.content,
      category: category.name
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Generar un nuevo código QR (para administradores)
router.post('/generate-qr', (req, res) => {
  try {
    const code = uuidv4();
    const insert = db.prepare('INSERT INTO qr_codes (code) VALUES (?)');
    const result = insert.run(code);

    res.json({
      success: true,
      qrCode: code,
      qrId: result.lastInsertRowid
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
