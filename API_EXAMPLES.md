# 📡 Ejemplos de Uso de la API

## Configuración Base

```javascript
const API_BASE = 'http://localhost:3000/api';
const ADMIN_KEY = 'admin-secret-key-2025';
```

## 1. Escaneo de QR

### Validar QR Code

```bash
curl -X POST http://localhost:3000/api/scan/validate \
  -H "Content-Type: application/json" \
  -d '{
    "qrCode": "REMERA_001",
    "deviceId": "device_123456"
  }'
```

**Respuesta exitosa:**
```json
{
  "success": true,
  "message": "QR válido, selecciona una categoría",
  "data": null
}
```

**Respuesta de error (ya escaneado):**
```json
{
  "success": false,
  "message": "Ya has escaneado esta remera anteriormente"
}
```

### Revelar Frase

```bash
curl -X POST http://localhost:3000/api/scan/reveal \
  -H "Content-Type: application/json" \
  -d '{
    "qrCode": "REMERA_001",
    "deviceId": "device_123456",
    "categoryId": 1
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Frase revelada con éxito",
  "data": {
    "id": 15,
    "qr_code": "REMERA_001",
    "scanned_at": "2025-12-10T15:30:00.000Z",
    "phrase_content": "¿Por qué los pájaros no usan Facebook? Porque ya tienen Twitter.",
    "category_name": "Chistes"
  }
}
```

## 2. Categorías (Público)

### Obtener todas las categorías

```bash
curl http://localhost:3000/api/categories
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Éxito",
  "data": [
    {
      "id": 1,
      "name": "Chistes",
      "description": "Frases divertidas y cómicas",
      "created_at": "2025-12-10T12:00:00.000Z"
    },
    {
      "id": 2,
      "name": "Horóscopo",
      "description": "Predicciones astrológicas",
      "created_at": "2025-12-10T12:00:00.000Z"
    }
  ]
}
```

### Obtener categoría por ID

```bash
curl http://localhost:3000/api/categories/1
```

## 3. Frases (Público)

### Obtener todas las frases

```bash
curl http://localhost:3000/api/phrases
```

### Filtrar frases por categoría

```bash
curl http://localhost:3000/api/phrases?categoryId=1
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Éxito",
  "data": [
    {
      "id": 1,
      "category_id": 1,
      "content": "¿Por qué los pájaros no usan Facebook? Porque ya tienen Twitter.",
      "created_at": "2025-12-10T12:00:00.000Z",
      "category_name": "Chistes"
    }
  ]
}
```

## 4. Administración (Requiere Autenticación)

### Crear Categoría

```bash
curl -X POST http://localhost:3000/api/admin/categories \
  -H "Content-Type: application/json" \
  -H "x-admin-key: admin-secret-key-2025" \
  -d '{
    "name": "Refranes",
    "description": "Sabiduría popular"
  }'
```

**Respuesta:**
```json
{
  "success": true,
  "message": "Categoría creada con éxito",
  "data": {
    "id": 6,
    "name": "Refranes",
    "description": "Sabiduría popular"
  }
}
```

### Actualizar Categoría

```bash
curl -X PUT http://localhost:3000/api/admin/categories/6 \
  -H "Content-Type: application/json" \
  -H "x-admin-key: admin-secret-key-2025" \
  -d '{
    "name": "Refranes Populares",
    "description": "Sabiduría popular argentina"
  }'
```

### Eliminar Categoría

```bash
curl -X DELETE http://localhost:3000/api/admin/categories/6 \
  -H "x-admin-key: admin-secret-key-2025"
```

### Crear Frase

```bash
curl -X POST http://localhost:3000/api/admin/phrases \
  -H "Content-Type: application/json" \
  -H "x-admin-key: admin-secret-key-2025" \
  -d '{
    "categoryId": 1,
    "content": "¿Cuál es el colmo de un electricista? Que sus hijos sean unos conductores."
  }'
```

### Actualizar Frase

```bash
curl -X PUT http://localhost:3000/api/admin/phrases/20 \
  -H "Content-Type: application/json" \
  -H "x-admin-key: admin-secret-key-2025" \
  -d '{
    "categoryId": 1,
    "content": "Nueva versión del chiste"
  }'
```

### Eliminar Frase

```bash
curl -X DELETE http://localhost:3000/api/admin/phrases/20 \
  -H "x-admin-key: admin-secret-key-2025"
```

## 5. Ejemplos con JavaScript (Frontend)

### Usando Fetch

```javascript
// Validar QR
async function validateQR(qrCode, deviceId) {
  const response = await fetch('http://localhost:3000/api/scan/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ qrCode, deviceId })
  });
  
  return await response.json();
}

// Obtener categorías
async function getCategories() {
  const response = await fetch('http://localhost:3000/api/categories');
  return await response.json();
}

// Crear categoría (admin)
async function createCategory(name, description, adminKey) {
  const response = await fetch('http://localhost:3000/api/admin/categories', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-admin-key': adminKey
    },
    body: JSON.stringify({ name, description })
  });
  
  return await response.json();
}
```

### Usando Axios

```javascript
import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

// Validar QR
const validateQR = async (qrCode, deviceId) => {
  const { data } = await api.post('/scan/validate', { qrCode, deviceId });
  return data;
};

// Revelar frase
const revealPhrase = async (qrCode, deviceId, categoryId) => {
  const { data } = await api.post('/scan/reveal', { 
    qrCode, 
    deviceId, 
    categoryId 
  });
  return data;
};

// Crear categoría (admin)
const createCategory = async (name, description, adminKey) => {
  const { data } = await api.post('/admin/categories', 
    { name, description },
    { headers: { 'x-admin-key': adminKey } }
  );
  return data;
};
```

## 6. Manejo de Errores

### Error 401 - No autorizado

```json
{
  "error": "No autorizado"
}
```

### Error 404 - No encontrado

```json
{
  "success": false,
  "message": "Categoría no encontrada"
}
```

### Error 409 - Conflicto (ya escaneado)

```json
{
  "success": false,
  "message": "Ya has escaneado esta remera anteriormente"
}
```

### Error 500 - Error del servidor

```json
{
  "error": "Error interno del servidor"
}
```

## 7. Testing con Postman

Importá esta colección en Postman:

```json
{
  "info": {
    "name": "QR Scanner API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Scan - Validate",
      "request": {
        "method": "POST",
        "header": [{"key": "Content-Type", "value": "application/json"}],
        "body": {
          "mode": "raw",
          "raw": "{\"qrCode\":\"TEST001\",\"deviceId\":\"device_test\"}"
        },
        "url": "http://localhost:3000/api/scan/validate"
      }
    },
    {
      "name": "Categories - Get All",
      "request": {
        "method": "GET",
        "url": "http://localhost:3000/api/categories"
      }
    },
    {
      "name": "Admin - Create Category",
      "request": {
        "method": "POST",
        "header": [
          {"key": "Content-Type", "value": "application/json"},
          {"key": "x-admin-key", "value": "admin-secret-key-2025"}
        ],
        "body": {
          "mode": "raw",
          "raw": "{\"name\":\"Nueva Categoría\",\"description\":\"Descripción\"}"
        },
        "url": "http://localhost:3000/api/admin/categories"
      }
    }
  ]
}
```

## 8. Health Check

```bash
curl http://localhost:3000/api/health
```

**Respuesta:**
```json
{
  "status": "OK",
  "message": "Servidor funcionando correctamente"
}
```
