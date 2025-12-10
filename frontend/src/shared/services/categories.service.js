import apiClient from './api.service';

class CategoriesService {
  async getAll() {
    const response = await apiClient.get('/categories');
    return response.data;
  }

  async getById(id) {
    const response = await apiClient.get(`/categories/${id}`);
    return response.data;
  }

  async create(name, description) {
    const response = await apiClient.post('/admin/categories', { name, description });
    return response.data;
  }

  async update(id, name, description) {
    const response = await apiClient.put(`/admin/categories/${id}`, { name, description });
    return response.data;
  }

  async delete(id) {
    const response = await apiClient.delete(`/admin/categories/${id}`);
    return response.data;
  }
}

export default new CategoriesService();
