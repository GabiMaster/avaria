# 👕 QR Scanner - Sistema de Frases en Remeras

Sistema completo para escanear códigos QR en remeras y revelar frases divertidas organizadas por categorías.

## 📋 Descripción del Proyecto

Este proyecto permite:
- 🔍 Escanear códigos QR únicos estampados en remeras
- 🎯 Elegir entre diferentes categorías (chistes, horóscopos, chamuyo, etc.)
- ✨ Revelar frases únicas asociadas a cada categoría
- 🔒 Garantizar que cada usuario solo pueda escanear una vez cada código QR
- 🎛️ Administrar categorías y frases mediante un panel administrativo

## 🏗️ Arquitectura del Proyecto

### Arquitectura por Capas + Modular

El proyecto está organizado siguiendo dos patrones arquitectónicos:

#### 1. **Arquitectura por Capas**
- **Capa de Presentación**: Controllers (Backend) / Components (Frontend)
- **Capa de Negocio**: Services
- **Capa de Acceso a Datos**: Repositories (Backend) / API Services (Frontend)

#### 2. **Arquitectura Modular basada en Features**
Cada funcionalidad principal está encapsulada en su propio módulo:

**Backend (`/backend/src`)**
```
src/
├── config/              # Configuración (DB)
├── features/            # Módulos por feature
│   ├── scan/           # Feature: Escaneo de QR
│   │   ├── scan.repository.js
│   │   ├── scan.service.js
│   │   ├── scan.controller.js
│   │   └── scan.routes.js
│   ├── categories/     # Feature: Gestión de categorías
│   │   ├── categories.repository.js
│   │   ├── categories.service.js
│   │   ├── categories.controller.js
│   │   └── categories.routes.js
│   ├── phrases/        # Feature: Gestión de frases
│   │   ├── phrases.repository.js
│   │   ├── phrases.service.js
│   │   ├── phrases.controller.js
│   │   └── phrases.routes.js
│   └── admin/          # Feature: Administración
│       └── admin.routes.js
├── shared/             # Código compartido
│   ├── middleware/
│   └── utils/
└── server.js           # Punto de entrada
```

**Frontend (`/frontend/src`)**
```
src/
├── features/           # Módulos por feature
│   ├── scan/          # Feature: Escaneo
│   │   ├── ScanPage.jsx
│   │   ├── ScanPage.css
│   │   ├── ResultPage.jsx
│   │   └── ResultPage.css
│   └── admin/         # Feature: Administración
│       ├── AdminPage.jsx
│       └── AdminPage.css
├── shared/            # Código compartido
│   ├── services/     # API clients
│   ├── components/   # Componentes reutilizables
│   ├── hooks/        # Custom hooks
│   └── utils/        # Utilidades
├── App.jsx
└── main.jsx
```

## 🛠️ Stack Tecnológico

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de Datos**: SQLite
- **Arquitectura**: Capas + Modular por Features

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios
- **Arquitectura**: Capas + Modular por Features

## 📦 Instalación

### Prerrequisitos
- Node.js (v16 o superior)
- npm o yarn

### Backend

```bash
cd backend
npm install
npm start
```

El servidor estará corriendo en `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🗄️ Estructura de Base de Datos

### Tablas

**users**
```sql
- id: INTEGER (PK, Auto-increment)
- device_id: TEXT (Unique) - Identificador único del dispositivo
- created_at: DATETIME
```

**categories**
```sql
- id: INTEGER (PK, Auto-increment)
- name: TEXT (Unique) - Nombre de la categoría
- description: TEXT - Descripción opcional
- created_at: DATETIME
```

**phrases**
```sql
- id: INTEGER (PK, Auto-increment)
- category_id: INTEGER (FK -> categories.id)
- content: TEXT - Contenido de la frase
- created_at: DATETIME
```

**scans**
```sql
- id: INTEGER (PK, Auto-increment)
- qr_code: TEXT - Código QR escaneado
- user_id: INTEGER (FK -> users.id)
- phrase_id: INTEGER (FK -> phrases.id)
- scanned_at: DATETIME
- UNIQUE(qr_code, user_id) - Un usuario no puede escanear el mismo QR dos veces
```

## 🔌 API Endpoints

### Rutas Públicas

#### Scan (Escaneo)
- `POST /api/scan/validate` - Valida si un usuario puede escanear un QR
  ```json
  Body: { "qrCode": "ABC123", "deviceId": "device_xyz" }
  ```

- `POST /api/scan/reveal` - Revela la frase según la categoría elegida
  ```json
  Body: { "qrCode": "ABC123", "deviceId": "device_xyz", "categoryId": 1 }
  ```

#### Categories (Categorías)
- `GET /api/categories` - Obtiene todas las categorías
- `GET /api/categories/:id` - Obtiene una categoría por ID

#### Phrases (Frases)
- `GET /api/phrases` - Obtiene todas las frases
- `GET /api/phrases?categoryId=1` - Filtra frases por categoría
- `GET /api/phrases/:id` - Obtiene una frase por ID

### Rutas Protegidas (Admin)

**Autenticación**: Requiere header `x-admin-key: admin-secret-key-2025`

#### Categorías
- `POST /api/admin/categories` - Crear categoría
- `PUT /api/admin/categories/:id` - Actualizar categoría
- `DELETE /api/admin/categories/:id` - Eliminar categoría

#### Frases
- `POST /api/admin/phrases` - Crear frase
- `PUT /api/admin/phrases/:id` - Actualizar frase
- `DELETE /api/admin/phrases/:id` - Eliminar frase

## 🚀 Flujo de Usuario

1. **Usuario escanea QR** → Redirige a `/scan?qr=CODIGO_UNICO`
2. **Sistema valida** → Verifica que el usuario no haya escaneado ese QR antes
3. **Usuario elige categoría** → Selecciona entre las opciones disponibles
4. **Sistema revela frase** → Muestra una frase aleatoria de la categoría elegida
5. **Se registra el escaneo** → Se guarda en la BD para evitar re-escaneos

## 🔐 Seguridad

- **Device ID**: Se genera un identificador único por dispositivo almacenado en localStorage
- **Validación de escaneos**: Constraint UNIQUE en BD previene escaneos duplicados
- **Admin Key**: Autenticación simple para operaciones administrativas (en producción usar JWT)

## 🎨 Características del Frontend

### Páginas
- **HomePage** (`/`): Página de bienvenida con información del sistema
- **ScanPage** (`/scan?qr=XXX`): Selección de categoría
- **ResultPage** (`/result`): Visualización de la frase revelada
- **AdminPage** (`/admin`): Panel de administración

### Componentes Compartidos
- `Button`: Botón reutilizable con variantes
- `Card`: Tarjeta con estilos consistentes
- `Loading`: Indicador de carga

### Servicios
- `api.service.js`: Cliente HTTP configurado
- `scan.service.js`: Operaciones de escaneo
- `categories.service.js`: Gestión de categorías
- `phrases.service.js`: Gestión de frases

## 📱 Generación de Códigos QR

Para generar los códigos QR que irán en las remeras, usa cualquier generador de QR con URLs como:

```
https://tu-dominio.com/scan?qr=CODIGO_UNICO_001
https://tu-dominio.com/scan?qr=CODIGO_UNICO_002
...
```

Cada código debe ser único para permitir el tracking correcto.

## 🔄 Mejoras Futuras

- [ ] Autenticación JWT para administradores
- [ ] Sistema de analytics (estadísticas de escaneos)
- [ ] Soporte para múltiples idiomas
- [ ] Integración con generador de QR automático
- [ ] Sistema de caché para mejorar rendimiento
- [ ] Tests unitarios e integración
- [ ] Deploy automatizado (Docker, CI/CD)

## 📄 Licencia

ISC

## 👥 Autor

Proyecto desarrollado para sistema de remeras con QR

---

**Nota**: Este proyecto usa una arquitectura escalable y modular que facilita agregar nuevas features sin afectar el código existente.
