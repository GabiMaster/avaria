# Backend - QR Scanner

Backend del sistema de escaneo de QR en remeras.

## Arquitectura

Este backend sigue una **arquitectura por capas + modular basada en features**.

### Capas

1. **Controllers**: Maneja las peticiones HTTP y respuestas
2. **Services**: Contiene la lógica de negocio
3. **Repositories**: Gestiona el acceso a datos

### Features (Módulos)

- **scan**: Escaneo y validación de códigos QR
- **categories**: Gestión de categorías de frases
- **phrases**: Gestión de frases
- **admin**: Rutas administrativas protegidas

## Instalación

```bash
npm install
```

## Ejecución

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm start
```

## Variables de Entorno (Opcional)

Crea un archivo `.env` si necesitas configurar:

```
PORT=3000
ADMIN_KEY=admin-secret-key-2025
```

## Estructura de Carpetas

```
src/
├── config/              # Configuración de DB
├── features/            # Features modulares
│   ├── scan/
│   ├── categories/
│   ├── phrases/
│   └── admin/
├── shared/              # Código compartido
│   ├── middleware/
│   └── utils/
└── server.js
```

## Base de Datos

SQLite (`qr_scanner.db`) se crea automáticamente al iniciar el servidor.

## API Endpoints

Ver documentación completa en `/README.md` principal.
