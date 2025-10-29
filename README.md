# 📋 MiniKanban - Full Stack Application

Sistema completo de gestión de tareas tipo Kanban con autenticación JWT, desarrollado como prueba técnica Full Stack.

**Backend:** Node.js + Express + Prisma ORM  
**Frontend:** Angular 17 + Angular Material  
**Base de datos:** SQLite (desarrollo) / PostgreSQL (producción)

---

## 🎯 Características Principales

### ✅ Autenticación y Usuarios
- Registro de usuarios con validación
- Login con JWT (JSON Web Tokens)
- Logout con invalidación de sesión
- Protección de rutas (Guards y Middlewares)
- Gestión de sesiones en base de datos

### ✅ Gestión de Tareas
- CRUD completo (Crear, Leer, Actualizar, Eliminar)
- Tablero Kanban visual con 3 columnas:
  - 📋 **TODO** - Tareas pendientes
  - ⚙️ **IN_PROGRESS** - En progreso
  - ✅ **DONE** - Completadas
- **Drag & Drop** fluido entre columnas
- Actualización en tiempo real
- Validaciones en backend y frontend

### ✅ UI/UX Moderna
- Diseño responsive (mobile-first)
- Angular Material Design
- Animaciones suaves
- Notificaciones toast
- Loading states
- Estados vacíos informativos

---

## 🏗️ Arquitectura
```
mini-kanban/
│
├── backend/                    # API REST
│   ├── src/
│   │   ├── routes/            # Definición de endpoints
│   │   ├── controllers/       # Manejo de requests/responses
│   │   ├── services/          # Lógica de negocio
│   │   ├── middlewares/       # Auth, errores
│   │   ├── utils/             # JWT, hash
│   │   └── app.js             # Entry point
│   ├── prisma/
│   │   └── schema.prisma      # Schema de BD
│   ├── .env                   # Variables de entorno
│   └── package.json
│
└── frontend/                   # SPA Angular
    └── mini-kanban-app/
        └── src/app/
            ├── core/          # Servicios, guards, interceptors
            ├── features/      # Componentes por feature
            │   ├── auth/      # Login, Register
            │   └── kanban/    # Tablero, columnas, cards
            └── shared/        # Componentes compartidos
```

### Patrones de Diseño

**Backend:**
- ✅ Arquitectura en capas (Routes → Controllers → Services → Models)
- ✅ Separación de responsabilidades
- ✅ Inyección de dependencias
- ✅ Manejo centralizado de errores

**Frontend:**
- ✅ Atomic Design (Atoms → Molecules → Organisms)
- ✅ Standalone Components (Angular 17)
- ✅ Programación reactiva (RxJS)
- ✅ Guards para protección de rutas
- ✅ Interceptors para manejo de tokens

---

## 🚀 Instalación Rápida

### Requisitos Previos
- Node.js 18 o superior
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone <repository-url>
cd mini-kanban
```

### 2. Backend - Setup
```bash
cd backend
npm install

# Configurar variables de entorno
cp .env.example .env
# Editar .env con tus valores

# Ejecutar migraciones de Prisma
npx prisma migrate dev
npx prisma generate

# Iniciar servidor
npm run dev
```

✅ Backend corriendo en: **http://localhost:3000**

### 3. Frontend - Setup
```bash
cd frontend/mini-kanban-app
npm install

# Iniciar aplicación
ng serve
# o
npm start
```

✅ Frontend corriendo en: **http://localhost:4200**

### 4. Probar la aplicación

1. Abre tu navegador en `http://localhost:4200`
2. Click en **"Registrarse"**
3. Crea una cuenta de prueba
4. ¡Empieza a crear tareas en tu tablero Kanban! 🎉

---

## 📚 Documentación Completa

- **[Backend README](./backend/README.md)** - API, endpoints, base de datos
- **[Frontend README](./frontend/mini-kanban-app/README.md)** - Componentes, servicios, guards

---
