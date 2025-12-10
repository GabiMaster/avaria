const scanService = require('./scan.service');
const { ApiResponse } = require('../../shared/utils/response');

class ScanController {
  async validateScan(req, res, next) {
    try {
      const { qrCode, deviceId } = req.body;

      if (!qrCode || !deviceId) {
        return ApiResponse.error(res, 'QR code y device ID son requeridos', 400);
      }

      await scanService.validateScan(qrCode, deviceId);
      return ApiResponse.success(res, null, 'QR válido, selecciona una categoría');
    } catch (error) {
      if (error.message === 'Ya has escaneado esta remera anteriormente') {
        return ApiResponse.error(res, error.message, 409);
      }
      next(error);
    }
  }

  async revealPhrase(req, res, next) {
    try {
      const { qrCode, deviceId, categoryId } = req.body;

      if (!qrCode || !deviceId || !categoryId) {
        return ApiResponse.error(res, 'QR code, device ID y categoría son requeridos', 400);
      }

      const result = await scanService.revealPhrase(qrCode, deviceId, categoryId);
      return ApiResponse.success(res, result, 'Frase revelada con éxito');
    } catch (error) {
      if (error.message.includes('Ya has escaneado') || error.message.includes('No hay frases')) {
        return ApiResponse.error(res, error.message, 400);
      }
      next(error);
    }
  }
}

module.exports = new ScanController();
