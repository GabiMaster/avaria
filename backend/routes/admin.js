const express = require('express');
const db = require('../database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { authenticateAdmin } = require('../middleware');

const router = express.Router();

// Login de administrador
router.post('/login', (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
    }

    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);

    if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }

    const token = jwt.sign(
      { id: admin.id, username: admin.username },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      token,
      admin: {
        id: admin.id,
        username: admin.username
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== CATEGORÍAS ==========

// Obtener todas las categorías
router.get('/categories', authenticateAdmin, (req, res) => {
  try {
    const categories = db.prepare(`
      SELECT c.*, 
        (SELECT COUNT(*) FROM phrases WHERE category_id = c.id) as phrases_count
      FROM categories c
      ORDER BY c.name
    `).all();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear categoría
router.post('/categories', authenticateAdmin, (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'El nombre es requerido' });
    }

    const insert = db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)');
    const result = insert.run(name, description || '');

    res.json({
      success: true,
      category: {
        id: result.lastInsertRowid,
        name,
        description
      }
    });
  } catch (error) {
    if (error.message.includes('UNIQUE constraint failed')) {
      res.status(409).json({ error: 'Ya existe una categoría con ese nombre' });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
});

// Actualizar categoría
router.put('/categories/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    if (!name) {
      return res.status(400).json({ error: 'El nombre es requerido' });
    }

    const update = db.prepare('UPDATE categories SET name = ?, description = ? WHERE id = ?');
    const result = update.run(name, description || '', id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar categoría
router.delete('/categories/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;

    const deleteStmt = db.prepare('DELETE FROM categories WHERE id = ?');
    const result = deleteStmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Categoría no encontrada' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== FRASES ==========

// Obtener todas las frases
router.get('/phrases', authenticateAdmin, (req, res) => {
  try {
    const { categoryId } = req.query;
    
    let query = `
      SELECT p.*, c.name as category_name
      FROM phrases p
      JOIN categories c ON p.category_id = c.id
    `;
    
    if (categoryId) {
      query += ' WHERE p.category_id = ?';
      const phrases = db.prepare(query + ' ORDER BY p.created_at DESC').all(categoryId);
      res.json(phrases);
    } else {
      const phrases = db.prepare(query + ' ORDER BY p.created_at DESC').all();
      res.json(phrases);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear frase
router.post('/phrases', authenticateAdmin, (req, res) => {
  try {
    const { categoryId, content } = req.body;

    if (!categoryId || !content) {
      return res.status(400).json({ error: 'Categoría y contenido son requeridos' });
    }

    const insert = db.prepare('INSERT INTO phrases (category_id, content) VALUES (?, ?)');
    const result = insert.run(categoryId, content);

    res.json({
      success: true,
      phrase: {
        id: result.lastInsertRowid,
        category_id: categoryId,
        content
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar frase
router.put('/phrases/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;
    const { categoryId, content } = req.body;

    if (!categoryId || !content) {
      return res.status(400).json({ error: 'Categoría y contenido son requeridos' });
    }

    const update = db.prepare('UPDATE phrases SET category_id = ?, content = ? WHERE id = ?');
    const result = update.run(categoryId, content, id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Frase no encontrada' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar frase
router.delete('/phrases/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params;

    const deleteStmt = db.prepare('DELETE FROM phrases WHERE id = ?');
    const result = deleteStmt.run(id);

    if (result.changes === 0) {
      return res.status(404).json({ error: 'Frase no encontrada' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ========== ESTADÍSTICAS ==========

// Obtener estadísticas generales
router.get('/stats', authenticateAdmin, (req, res) => {
  try {
    const stats = {
      totalScans: db.prepare('SELECT COUNT(*) as count FROM scans').get().count,
      totalQRCodes: db.prepare('SELECT COUNT(*) as count FROM qr_codes').get().count,
      totalCategories: db.prepare('SELECT COUNT(*) as count FROM categories').get().count,
      totalPhrases: db.prepare('SELECT COUNT(*) as count FROM phrases').get().count,
      scansByCategory: db.prepare(`
        SELECT c.name, COUNT(s.id) as count
        FROM categories c
        LEFT JOIN scans s ON c.id = s.category_id
        GROUP BY c.id, c.name
        ORDER BY count DESC
      `).all(),
      recentScans: db.prepare(`
        SELECT s.scanned_at, c.name as category, p.content as phrase
        FROM scans s
        JOIN categories c ON s.category_id = c.id
        JOIN phrases p ON s.phrase_id = p.id
        ORDER BY s.scanned_at DESC
        LIMIT 10
      `).all()
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
