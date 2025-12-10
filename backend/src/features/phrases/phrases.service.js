const phrasesRepository = require('./phrases.repository');
const categoriesRepository = require('../categories/categories.repository');

class PhrasesService {
  async getAllPhrases() {
    return await phrasesRepository.getAll();
  }

  async getPhraseById(id) {
    const phrase = await phrasesRepository.getById(id);
    if (!phrase) {
      throw new Error('Frase no encontrada');
    }
    return phrase;
  }

  async getPhrasesByCategory(categoryId) {
    return await phrasesRepository.getByCategory(categoryId);
  }

  async createPhrase(categoryId, content) {
    if (!content || content.trim() === '') {
      throw new Error('El contenido de la frase es requerido');
    }

    // Verificar que la categoría existe
    const category = await categoriesRepository.getById(categoryId);
    if (!category) {
      throw new Error('La categoría especificada no existe');
    }

    return await phrasesRepository.create(categoryId, content.trim());
  }

  async updatePhrase(id, categoryId, content) {
    await this.getPhraseById(id); // Verificar que existe

    // Verificar que la categoría existe
    const category = await categoriesRepository.getById(categoryId);
    if (!category) {
      throw new Error('La categoría especificada no existe');
    }

    return await phrasesRepository.update(id, categoryId, content.trim());
  }

  async deletePhrase(id) {
    await this.getPhraseById(id); // Verificar que existe
    const deleted = await phrasesRepository.delete(id);
    if (!deleted) {
      throw new Error('No se pudo eliminar la frase');
    }
    return true;
  }
}

module.exports = new PhrasesService();
