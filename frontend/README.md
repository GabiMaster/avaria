# Frontend - QR Scanner

Frontend del sistema de escaneo de QR en remeras construido con React + Vite.

## Arquitectura

Este frontend sigue una **arquitectura por capas + modular basada en features**.

### Capas

1. **Components**: Componentes de UI (presentación)
2. **Services**: Comunicación con API (acceso a datos)
3. **Utils**: Utilidades y helpers

### Features (Módulos)

- **scan**: Páginas de escaneo y resultado
- **admin**: Panel de administración

## Instalación

```bash
npm install
```

## Ejecución

### Desarrollo
```bash
npm run dev
```

### Build Producción
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

## Configuración

El archivo `vite.config.js` tiene configurado un proxy para `/api` que apunta a `http://localhost:3000`.

Si necesitas cambiar la URL del backend, modifica:

```javascript
// vite.config.js
proxy: {
  '/api': {
    target: 'http://localhost:3000',  // Cambia aquí
    changeOrigin: true
  }
}
```

## Estructura de Carpetas

```
src/
├── features/           # Features modulares
│   ├── scan/          # Escaneo y resultado
│   └── admin/         # Panel admin
├── shared/            # Código compartido
│   ├── components/   # Componentes reutilizables
│   ├── services/     # API clients
│   ├── hooks/        # Custom hooks
│   └── utils/        # Utilidades
├── App.jsx
└── main.jsx
```

## Rutas

- `/` - Página de inicio
- `/scan?qr=XXX` - Página de escaneo (requiere parámetro qr)
- `/result` - Página de resultado
- `/admin` - Panel de administración

## Componentes Compartidos

- `Button`: Botón con variantes (primary, secondary, danger, success)
- `Card`: Tarjeta estilizada
- `Loading`: Indicador de carga

## Servicios API

Todos los servicios están en `src/shared/services/`:

- `api.service.js`: Cliente HTTP base
- `scan.service.js`: Operaciones de escaneo
- `categories.service.js`: Gestión de categorías
- `phrases.service.js`: Gestión de frases

## Device ID

El sistema genera automáticamente un ID único por dispositivo que se almacena en localStorage para rastrear los escaneos.
