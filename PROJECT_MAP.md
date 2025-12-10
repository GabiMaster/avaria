# 🗺️ Mapa Visual del Proyecto

```
avaria/
│
├── 📚 DOCUMENTACIÓN (10 archivos)
│   ├── INDEX.md              ← Índice general (EMPIEZA AQUÍ)
│   ├── QUICK_START.md        ← Guía de instalación rápida
│   ├── README.md             ← Documentación principal
│   ├── ARCHITECTURE.md       ← Diagramas de arquitectura
│   ├── PROJECT_SUMMARY.md    ← Resumen ejecutivo
│   ├── API_EXAMPLES.md       ← Ejemplos de uso de API
│   ├── COMMANDS.md           ← Comandos útiles
│   └── .gitignore           ← Archivos ignorados por Git
│
├── 🔧 BACKEND (Node.js + Express + SQLite)
│   ├── package.json
│   ├── README.md
│   ├── seed.js              ← Script para poblar BD
│   │
│   └── src/
│       ├── server.js        ← Punto de entrada
│       │
│       ├── config/
│       │   └── database.js  ← Configuración de SQLite
│       │
│       ├── features/        ← 🎯 ARQUITECTURA MODULAR
│       │   │
│       │   ├── scan/        ← Feature: Escaneo de QR
│       │   │   ├── scan.repository.js   ← Capa: Data Access
│       │   │   ├── scan.service.js      ← Capa: Business Logic
│       │   │   ├── scan.controller.js   ← Capa: Presentation
│       │   │   └── scan.routes.js       ← Capa: Routes
│       │   │
│       │   ├── categories/  ← Feature: Categorías
│       │   │   ├── categories.repository.js
│       │   │   ├── categories.service.js
│       │   │   ├── categories.controller.js
│       │   │   └── categories.routes.js
│       │   │
│       │   ├── phrases/     ← Feature: Frases
│       │   │   ├── phrases.repository.js
│       │   │   ├── phrases.service.js
│       │   │   ├── phrases.controller.js
│       │   │   └── phrases.routes.js
│       │   │
│       │   └── admin/       ← Feature: Administración
│       │       └── admin.routes.js
│       │
│       └── shared/          ← Código compartido
│           ├── middleware/
│           │   ├── auth.middleware.js
│           │   └── error.middleware.js
│           └── utils/
│               └── response.js
│
└── 🎨 FRONTEND (React + Vite)
    ├── package.json
    ├── README.md
    ├── index.html
    ├── vite.config.js
    │
    └── src/
        ├── main.jsx         ← Punto de entrada
        ├── App.jsx          ← Componente principal
        ├── App.css
        ├── HomePage.jsx     ← Página de inicio
        ├── HomePage.css
        │
        ├── features/        ← 🎯 ARQUITECTURA MODULAR
        │   │
        │   ├── scan/        ← Feature: Escaneo
        │   │   ├── ScanPage.jsx        ← Selección de categoría
        │   │   ├── ScanPage.css
        │   │   ├── ResultPage.jsx      ← Resultado de frase
        │   │   └── ResultPage.css
        │   │
        │   └── admin/       ← Feature: Administración
        │       ├── AdminPage.jsx       ← CRUD de categorías/frases
        │       └── AdminPage.css
        │
        └── shared/          ← Código compartido
            ├── services/    ← Capa: API Clients
            │   ├── api.service.js
            │   ├── scan.service.js
            │   ├── categories.service.js
            │   └── phrases.service.js
            │
            ├── components/  ← Componentes reutilizables
            │   ├── Button.jsx
            │   ├── Button.css
            │   ├── Card.jsx
            │   ├── Card.css
            │   ├── Loading.jsx
            │   └── Loading.css
            │
            └── utils/       ← Utilidades
                ├── device.js
                └── errorHandler.js
```

## 📊 Estadísticas

```
Total de archivos: 50+

Backend:
  ├─ Features: 4 (scan, categories, phrases, admin)
  ├─ Archivos .js: 24
  └─ API Endpoints: 12

Frontend:
  ├─ Features: 2 (scan, admin)
  ├─ Páginas: 4 (Home, Scan, Result, Admin)
  ├─ Componentes compartidos: 3 (Button, Card, Loading)
  └─ Servicios: 4 (api, scan, categories, phrases)

Documentación:
  └─ Archivos .md: 10
```

## 🎯 Flujo de Trabajo

```
1. USUARIO ESCANEA QR
   │
   ▼
2. FRONTEND (ScanPage.jsx)
   │ ├─ Obtiene deviceId (device.js)
   │ └─ Valida QR (scanService)
   │
   ▼
3. API REST
   │ └─ POST /api/scan/validate
   │
   ▼
4. BACKEND (scan.routes.js)
   │ └─→ scan.controller.js
   │     └─→ scan.service.js
   │         └─→ scan.repository.js
   │             └─→ database.js
   │                 └─→ SQLite
   │
   ▼
5. FRONTEND MUESTRA CATEGORÍAS
   │ └─ categoriesService.getAll()
   │
   ▼
6. USUARIO ELIGE CATEGORÍA
   │
   ▼
7. FRONTEND REVELA FRASE
   │ └─ scanService.revealPhrase()
   │
   ▼
8. BACKEND ASIGNA FRASE RANDOM
   │ └─ phrases.repository.getRandomPhraseByCategory()
   │
   ▼
9. FRONTEND MUESTRA RESULTADO
   └─→ ResultPage.jsx
```

## 🏗️ Arquitectura en Capas

```
┌─────────────────────────────────────────┐
│         PRESENTATION LAYER              │
│  (Controllers, Routes, Components)      │
├─────────────────────────────────────────┤
│         BUSINESS LOGIC LAYER            │
│            (Services)                   │
├─────────────────────────────────────────┤
│         DATA ACCESS LAYER               │
│   (Repositories, API Services)          │
├─────────────────────────────────────────┤
│            DATABASE                     │
│            (SQLite)                     │
└─────────────────────────────────────────┘
```

## 🔄 Relaciones Entre Features

### Backend
```
admin.routes.js
    ├─→ categories.controller
    │   └─→ categories.service
    │       └─→ categories.repository
    │
    └─→ phrases.controller
        └─→ phrases.service
            └─→ phrases.repository

scan.routes.js
    └─→ scan.controller
        └─→ scan.service
            ├─→ scan.repository
            └─→ phrases.repository (para obtener frase random)
```

### Frontend
```
ScanPage
    ├─→ scanService.validateScan()
    ├─→ categoriesService.getAll()
    └─→ scanService.revealPhrase()
        └─→ ResultPage

AdminPage
    ├─→ categoriesService (CRUD)
    └─→ phrasesService (CRUD)
```

## 🗃️ Base de Datos

```
┌──────────┐      ┌──────────────┐
│  users   │      │  categories  │
├──────────┤      ├──────────────┤
│ id       │      │ id           │
│ device_id│      │ name         │
│          │      │ description  │
└────┬─────┘      └──────┬───────┘
     │                   │
     │    ┌──────────────┴────────┐
     │    │                       │
     │    ▼                       ▼
     │  ┌──────────┐         ┌─────────┐
     │  │ phrases  │         │         │
     │  ├──────────┤         │         │
     │  │ id       │         │         │
     └─→│ cat_id   │◄────────┤         │
        │ content  │         │         │
        └────┬─────┘         │         │
             │               │         │
             ▼               │         │
        ┌─────────┐          │         │
        │  scans  │          │         │
        ├─────────┤          │         │
        │ id      │          │         │
        │ qr_code │          │         │
        │ user_id │──────────┘         │
        │phrase_id│────────────────────┘
        └─────────┘
```

## 📱 Rutas Frontend

```
http://localhost:5173
    │
    ├─→ /                  (HomePage)
    ├─→ /scan?qr=XXX       (ScanPage)
    ├─→ /result            (ResultPage)
    └─→ /admin             (AdminPage)
```

## 🔌 API Endpoints

```
http://localhost:3000/api
    │
    ├─→ /health            (GET)
    │
    ├─→ /scan
    │   ├─→ /validate      (POST) 🔓
    │   └─→ /reveal        (POST) 🔓
    │
    ├─→ /categories
    │   ├─→ /              (GET)  🔓
    │   └─→ /:id           (GET)  🔓
    │
    ├─→ /phrases
    │   ├─→ /              (GET)  🔓
    │   └─→ /:id           (GET)  🔓
    │
    └─→ /admin             🔒 (requiere x-admin-key)
        ├─→ /categories
        │   ├─→ /          (POST)
        │   ├─→ /:id       (PUT)
        │   └─→ /:id       (DELETE)
        │
        └─→ /phrases
            ├─→ /          (POST)
            ├─→ /:id       (PUT)
            └─→ /:id       (DELETE)

🔓 = Público
🔒 = Requiere autenticación
```

---

**Tip**: Imprimí o guardá este mapa para tener una vista completa del proyecto.
