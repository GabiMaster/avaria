/**
 * Script para poblar la base de datos con datos de ejemplo
 * Ejecutar: node seed.js
 */

const db = require('./src/config/database');

const categories = [
  { name: 'Chistes', description: 'Frases divertidas y cómicas' },
  { name: 'Horóscopo', description: 'Predicciones astrológicas' },
  { name: 'Chamuyo', description: 'Frases para conquistar' },
  { name: 'Motivación', description: 'Frases inspiradoras' },
  { name: 'Filosofía', description: 'Pensamientos profundos' }
];

const phrases = [
  // Chistes
  { category: 'Chistes', content: '¿Por qué los pájaros no usan Facebook? Porque ya tienen Twitter.' },
  { category: 'Chistes', content: 'Doctor, ¿cómo puedo vivir 100 años? Deje de comer asado. ¿Y eso me hará vivir 100 años? No, pero se le va a hacer eterno.' },
  { category: 'Chistes', content: '¿Qué le dice un jardinero a otro? Nos vemos cuando podamos.' },
  
  // Horóscopo
  { category: 'Horóscopo', content: 'Hoy es un día perfecto para hacer eso que venís postergando. O para seguir postergándolo, vos sabés.' },
  { category: 'Horóscopo', content: 'Las estrellas dicen que tendrás un encuentro fortuito. Probablemente con tu cama después del trabajo.' },
  { category: 'Horóscopo', content: 'Tu número de la suerte es 42. No preguntés por qué, simplemente aceptalo.' },
  
  // Chamuyo
  { category: 'Chamuyo', content: 'Si fueras un triángulo, serías agudo.' },
  { category: 'Chamuyo', content: '¿Creés en el amor a primera vista o tengo que pasar de nuevo?' },
  { category: 'Chamuyo', content: 'No soy fotógrafo, pero puedo imaginarnos juntos.' },
  
  // Motivación
  { category: 'Motivación', content: 'El único modo de hacer un gran trabajo es amar lo que hacés.' },
  { category: 'Motivación', content: 'No cuentes los días, hacé que los días cuenten.' },
  { category: 'Motivación', content: 'La mejor forma de predecir el futuro es crearlo.' },
  
  // Filosofía
  { category: 'Filosofía', content: 'Pienso, luego existo. O tal vez solo existo porque pienso que pienso.' },
  { category: 'Filosofía', content: 'La vida es lo que pasa mientras estás ocupado haciendo otros planes.' },
  { category: 'Filosofía', content: 'No es más rico quien más tiene, sino quien menos necesita.' }
];

async function seed() {
  try {
    console.log('🌱 Iniciando seed de la base de datos...');
    
    await db.connect();
    
    // Insertar categorías
    console.log('📁 Insertando categorías...');
    const categoryIds = {};
    for (const cat of categories) {
      const result = await db.run(
        'INSERT OR IGNORE INTO categories (name, description) VALUES (?, ?)',
        [cat.name, cat.description]
      );
      
      // Obtener el ID de la categoría
      const category = await db.get('SELECT id FROM categories WHERE name = ?', [cat.name]);
      categoryIds[cat.name] = category.id;
      console.log(`  ✓ ${cat.name}`);
    }
    
    // Insertar frases
    console.log('\n💬 Insertando frases...');
    for (const phrase of phrases) {
      const categoryId = categoryIds[phrase.category];
      await db.run(
        'INSERT INTO phrases (category_id, content) VALUES (?, ?)',
        [categoryId, phrase.content]
      );
      console.log(`  ✓ [${phrase.category}] ${phrase.content.substring(0, 50)}...`);
    }
    
    console.log('\n✅ Seed completado exitosamente!');
    console.log(`📊 Total: ${categories.length} categorías, ${phrases.length} frases`);
    
    await db.close();
  } catch (error) {
    console.error('❌ Error durante el seed:', error);
    process.exit(1);
  }
}

seed();
