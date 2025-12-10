const db = require('../../config/database');

class ScanRepository {
  async getUserByDeviceId(deviceId) {
    return await db.get(
      'SELECT * FROM users WHERE device_id = ?',
      [deviceId]
    );
  }

  async createUser(deviceId) {
    const result = await db.run(
      'INSERT INTO users (device_id) VALUES (?)',
      [deviceId]
    );
    return { id: result.lastID, device_id: deviceId };
  }

  async checkIfScanned(qrCode, userId) {
    return await db.get(
      'SELECT * FROM scans WHERE qr_code = ? AND user_id = ?',
      [qrCode, userId]
    );
  }

  async createScan(qrCode, userId, phraseId) {
    const result = await db.run(
      'INSERT INTO scans (qr_code, user_id, phrase_id) VALUES (?, ?, ?)',
      [qrCode, userId, phraseId]
    );
    return { id: result.lastID };
  }

  async getScanWithDetails(scanId) {
    return await db.get(`
      SELECT 
        s.id, s.qr_code, s.scanned_at,
        p.content as phrase_content,
        c.name as category_name
      FROM scans s
      JOIN phrases p ON s.phrase_id = p.id
      JOIN categories c ON p.category_id = c.id
      WHERE s.id = ?
    `, [scanId]);
  }
}

module.exports = new ScanRepository();
