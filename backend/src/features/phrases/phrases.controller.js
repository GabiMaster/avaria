const phrasesService = require('./phrases.service');
const { ApiResponse } = require('../../shared/utils/response');

class PhrasesController {
  async getAll(req, res, next) {
    try {
      const { categoryId } = req.query;
      
      let phrases;
      if (categoryId) {
        phrases = await phrasesService.getPhrasesByCategory(categoryId);
      } else {
        phrases = await phrasesService.getAllPhrases();
      }
      
      return ApiResponse.success(res, phrases);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const phrase = await phrasesService.getPhraseById(req.params.id);
      return ApiResponse.success(res, phrase);
    } catch (error) {
      if (error.message === 'Frase no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const { categoryId, content } = req.body;
      const phrase = await phrasesService.createPhrase(categoryId, content);
      return ApiResponse.success(res, phrase, 'Frase creada con éxito', 201);
    } catch (error) {
      if (error.message.includes('requerido') || error.message.includes('no existe')) {
        return ApiResponse.error(res, error.message, 400);
      }
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { categoryId, content } = req.body;
      const phrase = await phrasesService.updatePhrase(req.params.id, categoryId, content);
      return ApiResponse.success(res, phrase, 'Frase actualizada con éxito');
    } catch (error) {
      if (error.message === 'Frase no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      if (error.message.includes('no existe')) {
        return ApiResponse.error(res, error.message, 400);
      }
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await phrasesService.deletePhrase(req.params.id);
      return ApiResponse.success(res, null, 'Frase eliminada con éxito');
    } catch (error) {
      if (error.message === 'Frase no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      next(error);
    }
  }
}

module.exports = new PhrasesController();
