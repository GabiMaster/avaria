# 📐 Diagrama de Arquitectura

## Arquitectura General del Sistema

```
┌─────────────────────────────────────────────────────────────────┐
│                         USUARIO                                  │
│                     (Escanea QR con móvil)                      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (React + Vite)                       │
│                  http://localhost:5173                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   Features   │  │   Features   │  │   Features   │          │
│  │    /scan     │  │    /admin    │  │   /home      │          │
│  └──────┬───────┘  └──────┬───────┘  └──────────────┘          │
│         │                  │                                     │
│  ┌──────▼──────────────────▼─────────────────────┐              │
│  │          Shared Services (API Clients)        │              │
│  │  - scanService  - categoriesService           │              │
│  │  - phrasesService  - apiService               │              │
│  └───────────────────┬───────────────────────────┘              │
│                      │                                           │
│  ┌──────────────────▼────────────────────────────┐              │
│  │       Shared Components & Utils               │              │
│  │  - Button  - Card  - Loading                  │              │
│  │  - device.js  - errorHandler.js               │              │
│  └───────────────────────────────────────────────┘              │
│                                                                  │
└────────────────────────────┬────────────────────────────────────┘
                             │ HTTP/REST API
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                  BACKEND (Node.js + Express)                     │
│                    http://localhost:3000                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                   API Routes Layer                         │ │
│  │  /api/scan  /api/categories  /api/phrases  /api/admin     │ │
│  └─────────────────────┬──────────────────────────────────────┘ │
│                        │                                         │
│  ┌─────────────────────▼──────────────────────────────────────┐ │
│  │               Controllers Layer                            │ │
│  │  scanController  categoriesController  phrasesController   │ │
│  └─────────────────────┬──────────────────────────────────────┘ │
│                        │                                         │
│  ┌─────────────────────▼──────────────────────────────────────┐ │
│  │                Services Layer (Business Logic)             │ │
│  │  scanService  categoriesService  phrasesService            │ │
│  └─────────────────────┬──────────────────────────────────────┘ │
│                        │                                         │
│  ┌─────────────────────▼──────────────────────────────────────┐ │
│  │            Repositories Layer (Data Access)                │ │
│  │  scanRepository  categoriesRepository  phrasesRepository   │ │
│  └─────────────────────┬──────────────────────────────────────┘ │
│                        │                                         │
└────────────────────────┼─────────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DATABASE (SQLite)                              │
│                    qr_scanner.db                                 │
├─────────────────────────────────────────────────────────────────┤
│  ┌────────┐  ┌────────────┐  ┌─────────┐  ┌────────┐           │
│  │ users  │  │ categories │  │ phrases │  │ scans  │           │
│  └────────┘  └────────────┘  └─────────┘  └────────┘           │
└─────────────────────────────────────────────────────────────────┘
```

## Arquitectura por Capas + Modular

### Backend Features

```
src/
├── features/
│   ├── scan/                    ← Feature: Escaneo de QR
│   │   ├── scan.repository.js   ← Capa: Data Access
│   │   ├── scan.service.js      ← Capa: Business Logic
│   │   ├── scan.controller.js   ← Capa: Presentation
│   │   └── scan.routes.js       ← Capa: API Routes
│   │
│   ├── categories/              ← Feature: Categorías
│   │   ├── categories.repository.js
│   │   ├── categories.service.js
│   │   ├── categories.controller.js
│   │   └── categories.routes.js
│   │
│   ├── phrases/                 ← Feature: Frases
│   │   ├── phrases.repository.js
│   │   ├── phrases.service.js
│   │   ├── phrases.controller.js
│   │   └── phrases.routes.js
│   │
│   └── admin/                   ← Feature: Admin
│       └── admin.routes.js
│
└── shared/                      ← Código compartido
    ├── middleware/
    └── utils/
```

### Frontend Features

```
src/
├── features/
│   ├── scan/                    ← Feature: Escaneo
│   │   ├── ScanPage.jsx         ← Capa: Presentation
│   │   └── ResultPage.jsx
│   │
│   └── admin/                   ← Feature: Admin
│       └── AdminPage.jsx
│
└── shared/                      ← Código compartido
    ├── services/                ← Capa: Data Access
    │   ├── api.service.js
    │   ├── scan.service.js
    │   ├── categories.service.js
    │   └── phrases.service.js
    │
    ├── components/              ← Componentes reutilizables
    └── utils/                   ← Utilidades
```

## Flujo de Datos: Escaneo de QR

```
1. Usuario escanea QR
   │
   ├─→ URL: /scan?qr=ABC123
   │
   ▼
2. ScanPage (Frontend)
   │
   ├─→ getDeviceId()          [utils/device.js]
   ├─→ scanService.validateScan()  [services/scan.service.js]
   │
   ▼
3. API Request
   │
   ├─→ POST /api/scan/validate
   │
   ▼
4. Backend Route
   │
   ├─→ scanController.validateScan()
   │
   ▼
5. scanService.validateScan()
   │
   ├─→ scanRepository.getUserByDeviceId()
   ├─→ scanRepository.checkIfScanned()
   │
   ▼
6. Database Query (SQLite)
   │
   └─→ SELECT * FROM scans WHERE qr_code = ? AND user_id = ?
   │
   ▼
7. Response
   │
   └─→ { success: true/false }
   │
   ▼
8. Frontend muestra categorías o error
```

## Ventajas de esta Arquitectura

### ✅ Separación de Responsabilidades
- Cada capa tiene un propósito específico
- Fácil de testear cada capa independientemente

### ✅ Modularidad
- Features independientes y autocontenidos
- Agregar nuevas features sin afectar las existentes

### ✅ Mantenibilidad
- Código organizado y predecible
- Fácil encontrar y modificar funcionalidades

### ✅ Escalabilidad
- Fácil agregar nuevas capas o features
- Cada módulo puede crecer independientemente

### ✅ Reusabilidad
- Servicios y componentes compartidos
- Lógica de negocio centralizada
