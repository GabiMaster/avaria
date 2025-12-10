import apiClient from './api.service';

class PhrasesService {
  async getAll(categoryId = null) {
    const params = categoryId ? { categoryId } : {};
    const response = await apiClient.get('/phrases', { params });
    return response.data;
  }

  async getById(id) {
    const response = await apiClient.get(`/phrases/${id}`);
    return response.data;
  }

  async create(categoryId, content) {
    const response = await apiClient.post('/admin/phrases', { categoryId, content });
    return response.data;
  }

  async update(id, categoryId, content) {
    const response = await apiClient.put(`/admin/phrases/${id}`, { categoryId, content });
    return response.data;
  }

  async delete(id) {
    const response = await apiClient.delete(`/admin/phrases/${id}`);
    return response.data;
  }
}

export default new PhrasesService();
