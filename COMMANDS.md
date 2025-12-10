# 🛠️ Comandos Útiles para Desarrollo

## 📦 Instalación Inicial

### Backend
```powershell
cd backend
npm install
```

### Frontend
```powershell
cd frontend
npm install
```

## 🚀 Ejecución

### Backend (Desarrollo)
```powershell
cd backend
npm run dev
```
Servidor en: http://localhost:3000

### Backend (Producción)
```powershell
cd backend
npm start
```

### Frontend (Desarrollo)
```powershell
cd frontend
npm run dev
```
Aplicación en: http://localhost:5173

### Frontend (Build)
```powershell
cd frontend
npm run build
```

## 🌱 Base de Datos

### Poblar con datos de ejemplo
```powershell
cd backend
npm run seed
```

### Resetear base de datos
```powershell
cd backend
Remove-Item qr_scanner.db
npm run seed
```

### Ver base de datos (con SQLite browser)
```powershell
# Instalar sqlite3 globalmente si no lo tenés
npm install -g sqlite3

# Abrir DB
sqlite3 backend/qr_scanner.db

# Comandos SQLite útiles:
# .tables                  # Ver tablas
# .schema                  # Ver esquema
# SELECT * FROM categories;  # Ver categorías
# SELECT * FROM phrases;     # Ver frases
# SELECT * FROM scans;       # Ver escaneos
# .exit                    # Salir
```

## 🧪 Testing Manual

### Probar escaneo de QR
```powershell
# Abrir en navegador:
start http://localhost:5173/scan?qr=TEST001
```

### Probar panel admin
```powershell
start http://localhost:5173/admin
# Usar clave: admin-secret-key-2025
```

### Probar API con curl (PowerShell)

#### Validar QR
```powershell
$body = @{
    qrCode = "TEST001"
    deviceId = "device_test"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/scan/validate" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

#### Obtener categorías
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/categories"
```

#### Crear categoría (admin)
```powershell
$body = @{
    name = "Nueva Categoría"
    description = "Descripción de prueba"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/admin/categories" `
    -Method Post `
    -Body $body `
    -ContentType "application/json" `
    -Headers @{"x-admin-key"="admin-secret-key-2025"}
```

## 📝 Logs y Debugging

### Ver logs del backend
```powershell
cd backend
npm run dev
# Los logs aparecen en la consola
```

### Ver logs del frontend
```powershell
cd frontend
npm run dev
# Abrir DevTools del navegador (F12)
```

### Limpiar caché del navegador
```
F12 > Application > Clear storage > Clear site data
```

## 🔧 Mantenimiento

### Actualizar dependencias
```powershell
# Backend
cd backend
npm update

# Frontend
cd frontend
npm update
```

### Ver dependencias desactualizadas
```powershell
npm outdated
```

### Limpiar node_modules
```powershell
# Backend
cd backend
Remove-Item -Recurse -Force node_modules
npm install

# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules
npm install
```

## 📊 Consultas SQL Útiles

```sql
-- Ver total de escaneos por categoría
SELECT 
    c.name as categoria,
    COUNT(s.id) as total_escaneos
FROM scans s
JOIN phrases p ON s.phrase_id = p.id
JOIN categories c ON p.category_id = c.id
GROUP BY c.id;

-- Ver usuarios únicos
SELECT COUNT(DISTINCT device_id) as usuarios_unicos FROM users;

-- Ver QR más escaneados
SELECT 
    qr_code,
    COUNT(*) as total_escaneos
FROM scans
GROUP BY qr_code
ORDER BY total_escaneos DESC;

-- Ver escaneos recientes
SELECT 
    s.qr_code,
    c.name as categoria,
    p.content as frase,
    s.scanned_at
FROM scans s
JOIN phrases p ON s.phrase_id = p.id
JOIN categories c ON p.category_id = c.id
ORDER BY s.scanned_at DESC
LIMIT 10;

-- Ver estadísticas generales
SELECT 
    (SELECT COUNT(*) FROM users) as total_usuarios,
    (SELECT COUNT(*) FROM categories) as total_categorias,
    (SELECT COUNT(*) FROM phrases) as total_frases,
    (SELECT COUNT(*) FROM scans) as total_escaneos;
```

## 🔄 Git

### Inicializar repositorio
```powershell
git init
git add .
git commit -m "Initial commit - QR Scanner project"
```

### Ignorar archivos
El archivo `.gitignore` ya está configurado para ignorar:
- node_modules/
- *.db (base de datos)
- .env
- dist/
- build/

## 🌐 Deployment

### Backend (ejemplo con Node.js server)
```powershell
cd backend
npm install --production
$env:PORT = "3000"
npm start
```

### Frontend (build para producción)
```powershell
cd frontend
npm run build
# Los archivos estarán en frontend/dist/
```

## 📱 Generar QR Codes

### Usando QR Code Generator online
```
https://www.qr-code-generator.com/

URL a codificar:
https://tu-dominio.com/scan?qr=REMERA_001
```

### Usando Node.js (opcional)
```powershell
npm install -g qrcode-terminal

# Generar QR en terminal
qrcode-terminal "http://localhost:5173/scan?qr=TEST001"
```

## 🐛 Troubleshooting

### Puerto ocupado
```powershell
# Ver qué proceso usa el puerto 3000
netstat -ano | findstr :3000

# Matar proceso
taskkill /PID <PID> /F
```

### Resetear todo
```powershell
# Backend
cd backend
Remove-Item -Recurse -Force node_modules
Remove-Item qr_scanner.db
Remove-Item package-lock.json
npm install
npm run seed

# Frontend
cd frontend
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

## 📋 Checklist Pre-Deploy

- [ ] Variables de entorno configuradas
- [ ] Admin key cambiado
- [ ] Base de datos poblada
- [ ] Frontend buildeado
- [ ] URLs de API actualizadas
- [ ] CORS configurado
- [ ] Tests pasando
- [ ] Logs configurados

## 💡 Tips de Desarrollo

1. **Usar nodemon para backend**: Ya está configurado con `npm run dev`
2. **Hot reload en frontend**: Vite lo hace automáticamente
3. **Ver cambios en DB**: Usar un browser de SQLite
4. **Debug en frontend**: F12 > Console
5. **Debug en backend**: Agregar `console.log()` en servicios

## 🔒 Seguridad en Producción

1. **Cambiar admin key**
   - Backend: `src/shared/middleware/auth.middleware.js`
   - Usar variable de entorno

2. **CORS restrictivo**
   - Backend: `src/server.js`
   - Configurar dominios permitidos

3. **Rate limiting**
   - Considerar agregar `express-rate-limit`

4. **HTTPS**
   - Usar certificado SSL en producción

---

**Nota**: Todos estos comandos son para Windows PowerShell. Si usás otro terminal, adaptá los comandos según corresponda.
