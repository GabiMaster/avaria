const db = require('../../config/database');

class PhrasesRepository {
  async getAll() {
    return await db.all(`
      SELECT p.*, c.name as category_name 
      FROM phrases p
      JOIN categories c ON p.category_id = c.id
      ORDER BY p.created_at DESC
    `);
  }

  async getById(id) {
    return await db.get(`
      SELECT p.*, c.name as category_name 
      FROM phrases p
      JOIN categories c ON p.category_id = c.id
      WHERE p.id = ?
    `, [id]);
  }

  async getByCategory(categoryId) {
    return await db.all(
      'SELECT * FROM phrases WHERE category_id = ?',
      [categoryId]
    );
  }

  async getRandomPhraseByCategory(categoryId) {
    return await db.get(
      'SELECT * FROM phrases WHERE category_id = ? ORDER BY RANDOM() LIMIT 1',
      [categoryId]
    );
  }

  async create(categoryId, content) {
    const result = await db.run(
      'INSERT INTO phrases (category_id, content) VALUES (?, ?)',
      [categoryId, content]
    );
    return await this.getById(result.lastID);
  }

  async update(id, categoryId, content) {
    await db.run(
      'UPDATE phrases SET category_id = ?, content = ? WHERE id = ?',
      [categoryId, content, id]
    );
    return await this.getById(id);
  }

  async delete(id) {
    const result = await db.run('DELETE FROM phrases WHERE id = ?', [id]);
    return result.changes > 0;
  }
}

module.exports = new PhrasesRepository();
