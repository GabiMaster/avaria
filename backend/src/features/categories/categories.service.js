const categoriesRepository = require('./categories.repository');

class CategoriesService {
  async getAllCategories() {
    return await categoriesRepository.getAll();
  }

  async getCategoryById(id) {
    const category = await categoriesRepository.getById(id);
    if (!category) {
      throw new Error('Categoría no encontrada');
    }
    return category;
  }

  async createCategory(name, description) {
    if (!name || name.trim() === '') {
      throw new Error('El nombre de la categoría es requerido');
    }
    return await categoriesRepository.create(name.trim(), description);
  }

  async updateCategory(id, name, description) {
    await this.getCategoryById(id); // Verificar que existe
    return await categoriesRepository.update(id, name.trim(), description);
  }

  async deleteCategory(id) {
    await this.getCategoryById(id); // Verificar que existe
    const deleted = await categoriesRepository.delete(id);
    if (!deleted) {
      throw new Error('No se pudo eliminar la categoría');
    }
    return true;
  }
}

module.exports = new CategoriesService();
