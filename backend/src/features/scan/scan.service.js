const scanRepository = require('./scan.repository');
const phrasesRepository = require('../phrases/phrases.repository');

class ScanService {
  async validateScan(qrCode, deviceId) {
    // 1. Obtener o crear usuario
    let user = await scanRepository.getUserByDeviceId(deviceId);
    if (!user) {
      user = await scanRepository.createUser(deviceId);
    }

    // 2. Verificar si ya escaneó este QR
    const existingScan = await scanRepository.checkIfScanned(qrCode, user.id);
    if (existingScan) {
      throw new Error('Ya has escaneado esta remera anteriormente');
    }

    return { userId: user.id };
  }

  async revealPhrase(qrCode, deviceId, categoryId) {
    // 1. Validar que no haya escaneado antes
    const { userId } = await this.validateScan(qrCode, deviceId);

    // 2. Obtener una frase aleatoria de la categoría
    const phrase = await phrasesRepository.getRandomPhraseByCategory(categoryId);
    if (!phrase) {
      throw new Error('No hay frases disponibles en esta categoría');
    }

    // 3. Registrar el escaneo
    const scan = await scanRepository.createScan(qrCode, userId, phrase.id);

    // 4. Retornar detalles completos
    return await scanRepository.getScanWithDetails(scan.id);
  }
}

module.exports = new ScanService();
