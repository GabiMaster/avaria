# 🚀 Guía de Inicio Rápido

## Instalación y Ejecución

### 1️⃣ Backend

```bash
cd backend
npm install
npm run seed    # Poblar la BD con datos de ejemplo
npm run dev     # Iniciar servidor en modo desarrollo
```

El backend estará en: http://localhost:3000

### 2️⃣ Frontend

```bash
cd frontend
npm install
npm run dev     # Iniciar aplicación en modo desarrollo
```

El frontend estará en: http://localhost:5173

## 📝 Primeros Pasos

### 1. Poblar la Base de Datos

Ejecutá el seed para crear categorías y frases de ejemplo:

```bash
cd backend
npm run seed
```

### 2. Probar el Sistema

#### Opción A: Simular escaneo de QR

Abrí en tu navegador:
```
http://localhost:5173/scan?qr=TEST001
```

#### Opción B: Panel de Administración

1. Andá a: http://localhost:5173/admin
2. Ingresá la clave: `admin-secret-key-2025`
3. Creá categorías y frases

### 3. Generar Códigos QR Reales

Usá cualquier generador de QR online con URLs como:

```
http://localhost:5173/scan?qr=REMERA_001
http://localhost:5173/scan?qr=REMERA_002
http://localhost:5173/scan?qr=REMERA_003
```

En producción, reemplazá `localhost:5173` por tu dominio real.

## 🎯 Flujo Completo de Prueba

1. **Escanear QR**: Abrí `http://localhost:5173/scan?qr=TEST001`
2. **Elegir Categoría**: Seleccioná una categoría (ej: "Chistes")
3. **Ver Frase**: Se revelará una frase aleatoria
4. **Intentar re-escanear**: Si intentás de nuevo con `?qr=TEST001`, te bloqueará
5. **Otro usuario**: Abrí en modo incógnito o borrá localStorage, podrás escanear el mismo QR

## 🔑 Credenciales

- **Admin Key**: `admin-secret-key-2025`

## 📚 Documentación Completa

Ver `README.md` para más detalles sobre arquitectura, API endpoints, y deployment.

## ⚠️ Problemas Comunes

### Puerto ocupado
Si el puerto 3000 o 5173 está ocupado, cambiá en:
- Backend: `backend/src/server.js` (PORT)
- Frontend: `frontend/vite.config.js` (server.port)

### Base de datos no se crea
Asegurate de tener permisos de escritura en la carpeta `backend/`

### Frontend no conecta con Backend
Verificá que el proxy en `vite.config.js` apunte a `http://localhost:3000`

## 🎉 ¡Listo!

Ahora tenés un sistema completo de QR Scanner funcionando con arquitectura profesional por capas y modular.
