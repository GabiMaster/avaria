import apiClient from './api.service';

class ScanService {
  async validateScan(qrCode, deviceId) {
    const response = await apiClient.post('/scan/validate', { qrCode, deviceId });
    return response.data;
  }

  async revealPhrase(qrCode, deviceId, categoryId) {
    const response = await apiClient.post('/scan/reveal', { qrCode, deviceId, categoryId });
    return response.data;
  }
}

export default new ScanService();
