const categoriesService = require('./categories.service');
const { ApiResponse } = require('../../shared/utils/response');

class CategoriesController {
  async getAll(req, res, next) {
    try {
      const categories = await categoriesService.getAllCategories();
      return ApiResponse.success(res, categories);
    } catch (error) {
      next(error);
    }
  }

  async getById(req, res, next) {
    try {
      const category = await categoriesService.getCategoryById(req.params.id);
      return ApiResponse.success(res, category);
    } catch (error) {
      if (error.message === 'Categoría no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      next(error);
    }
  }

  async create(req, res, next) {
    try {
      const { name, description } = req.body;
      const category = await categoriesService.createCategory(name, description);
      return ApiResponse.success(res, category, 'Categoría creada con éxito', 201);
    } catch (error) {
      if (error.message.includes('requerido')) {
        return ApiResponse.error(res, error.message, 400);
      }
      next(error);
    }
  }

  async update(req, res, next) {
    try {
      const { name, description } = req.body;
      const category = await categoriesService.updateCategory(req.params.id, name, description);
      return ApiResponse.success(res, category, 'Categoría actualizada con éxito');
    } catch (error) {
      if (error.message === 'Categoría no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      next(error);
    }
  }

  async delete(req, res, next) {
    try {
      await categoriesService.deleteCategory(req.params.id);
      return ApiResponse.success(res, null, 'Categoría eliminada con éxito');
    } catch (error) {
      if (error.message === 'Categoría no encontrada') {
        return ApiResponse.error(res, error.message, 404);
      }
      next(error);
    }
  }
}

module.exports = new CategoriesController();
