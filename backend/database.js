const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const db = new Database(path.join(__dirname, 'database.db'));

// Configurar base de datos
db.pragma('journal_mode = WAL');

// Crear tablas
function initializeDatabase() {
  // Tabla de usuarios (para control de escaneos)
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      device_id TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabla de categorías
  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT UNIQUE NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabla de frases
  db.exec(`
    CREATE TABLE IF NOT EXISTS phrases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
    )
  `);

  // Tabla de códigos QR
  db.exec(`
    CREATE TABLE IF NOT EXISTS qr_codes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      code TEXT UNIQUE NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Tabla de escaneos (para trackear quién escaneó qué)
  db.exec(`
    CREATE TABLE IF NOT EXISTS scans (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      qr_code_id INTEGER NOT NULL,
      device_id TEXT NOT NULL,
      category_id INTEGER NOT NULL,
      phrase_id INTEGER NOT NULL,
      scanned_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (qr_code_id) REFERENCES qr_codes(id) ON DELETE CASCADE,
      FOREIGN KEY (category_id) REFERENCES categories(id),
      FOREIGN KEY (phrase_id) REFERENCES phrases(id),
      UNIQUE(qr_code_id, device_id)
    )
  `);

  // Tabla de administradores
  db.exec(`
    CREATE TABLE IF NOT EXISTS admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Crear admin por defecto si no existe
  const adminExists = db.prepare('SELECT COUNT(*) as count FROM admins').get();
  if (adminExists.count === 0) {
    const defaultPassword = process.env.ADMIN_PASSWORD || 'admin123';
    const hashedPassword = bcrypt.hashSync(defaultPassword, 10);
    db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run(
      process.env.ADMIN_USERNAME || 'admin',
      hashedPassword
    );
    console.log('✅ Admin creado con usuario:', process.env.ADMIN_USERNAME || 'admin');
  }

  // Insertar categorías de ejemplo si no existen
  const categoriesCount = db.prepare('SELECT COUNT(*) as count FROM categories').get();
  if (categoriesCount.count === 0) {
    const insertCategory = db.prepare('INSERT INTO categories (name, description) VALUES (?, ?)');
    insertCategory.run('Chistes', 'Frases graciosas y divertidas');
    insertCategory.run('Horóscopo', 'Predicciones astrológicas');
    insertCategory.run('Chamuyo', 'Frases para conquistar');
    insertCategory.run('Motivación', 'Frases inspiradoras');
    insertCategory.run('Datos Curiosos', 'Información interesante');
    console.log('✅ Categorías de ejemplo creadas');
  }

  // Insertar frases de ejemplo si no existen
  const phrasesCount = db.prepare('SELECT COUNT(*) as count FROM phrases').get();
  if (phrasesCount.count === 0) {
    const insertPhrase = db.prepare('INSERT INTO phrases (category_id, content) VALUES (?, ?)');
    
    // Chistes (category_id = 1)
    insertPhrase.run(1, '¿Por qué los programadores prefieren el modo oscuro? Porque la luz atrae a los bugs! 🐛');
    insertPhrase.run(1, '¿Cómo se despiden los químicos? Ácido un placer! 🧪');
    insertPhrase.run(1, 'Un byte entra a un bar, el cantinero le pregunta: ¿Qué te sirvo? El byte responde: No importa, con 8 bits estoy completo 💾');
    
    // Horóscopo (category_id = 2)
    insertPhrase.run(2, 'Hoy es un buen día para encontrarte con alguien especial... ¡Y esa persona fuiste tú mismo al escanear este QR! ✨');
    insertPhrase.run(2, 'Las estrellas predicen que algo bueno está por venir... probablemente tu cena 🌟');
    insertPhrase.run(2, 'Tu futuro es prometedor, especialmente si sigues escaneando códigos QR de remeras cool 🔮');
    
    // Chamuyo (category_id = 3)
    insertPhrase.run(3, '¿Eres un código QR? Porque no puedo dejar de escanearte con la mirada 😎');
    insertPhrase.run(3, 'Si la belleza fuera delito, estarías cumpliendo cadena perpetua 💕');
    insertPhrase.run(3, '¿Tienes un mapa? Porque me perdí en tus ojos... y en este QR también 🗺️');
    
    // Motivación (category_id = 4)
    insertPhrase.run(4, 'El único modo de hacer un gran trabajo es amar lo que haces. ¡Sigue adelante! 💪');
    insertPhrase.run(4, 'Cada día es una nueva oportunidad para ser mejor que ayer 🌅');
    insertPhrase.run(4, 'No cuentes los días, haz que los días cuenten ⭐');
    
    // Datos Curiosos (category_id = 5)
    insertPhrase.run(5, 'Las abejas pueden reconocer rostros humanos 🐝');
    insertPhrase.run(5, 'Un pulpo tiene tres corazones y sangre azul 🐙');
    insertPhrase.run(5, 'El código QR fue inventado en Japón en 1994 para rastrear piezas de automóviles 📱');
    
    console.log('✅ Frases de ejemplo creadas');
  }

  console.log('✅ Base de datos inicializada correctamente');
}

// Inicializar la base de datos
initializeDatabase();

module.exports = db;
