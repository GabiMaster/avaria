const db = require('../../config/database');

class CategoriesRepository {
  async getAll() {
    return await db.all('SELECT * FROM categories ORDER BY name ASC');
  }

  async getById(id) {
    return await db.get('SELECT * FROM categories WHERE id = ?', [id]);
  }

  async create(name, description) {
    const result = await db.run(
      'INSERT INTO categories (name, description) VALUES (?, ?)',
      [name, description]
    );
    return { id: result.lastID, name, description };
  }

  async update(id, name, description) {
    await db.run(
      'UPDATE categories SET name = ?, description = ? WHERE id = ?',
      [name, description, id]
    );
    return await this.getById(id);
  }

  async delete(id) {
    const result = await db.run('DELETE FROM categories WHERE id = ?', [id]);
    return result.changes > 0;
  }
}

module.exports = new CategoriesRepository();
