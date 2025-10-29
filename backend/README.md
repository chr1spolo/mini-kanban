# MiniKanban - Backend API

API REST desarrollada con Node.js, Express y Prisma ORM para gestionar un tablero Kanban con autenticación JWT.

## 🚀 Tecnologías

- **Node.js 18+**
- **Express.js** - Framework web
- **Prisma ORM** - ORM y migraciones
- **SQLite** - Base de datos (desarrollo)
- **JWT** - Autenticación
- **bcryptjs** - Hash de contraseñas
- **CORS**

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm o yarn

## 🔧 Instalación

### 1. Instalar dependencias
```bash
cd backend
npm install
```

### 2. Configurar variables de entorno

Crea un archivo `.env` copiando el ejemplo:
```bash
cp .env.example .env
```

Edita `.env` con tus valores:
```env
DATABASE_URL="file:./dev.db"
PORT=3000
JWT_SECRET="tu_secreto_super_seguro_aqui"
JWT_EXPIRES_IN="7d"
JWT_REFRESH_SECRET="tu_refresh_secret_super_seguro"
JWT_REFRESH_EXPIRES_IN="30d"
```

> ⚠️ **IMPORTANTE**: Para generar llaves puedes usar 
(openssl rand -base64 32)

### 3. Ejecutar migraciones de Prisma
```bash
npx prisma migrate dev
npx prisma generate
```

Esto creará:
- Base de datos SQLite (`prisma/dev.db`)
- Tablas: `User`, `Task`, `Session`
- Cliente de Prisma actualizado

### 4. Iniciar el servidor
```bash
# Modo desarrollo (con nodemon - recarga automática)
npm run dev

# Modo producción
npm start
```

El servidor estará corriendo en `http://localhost:3000`

Verás en consola:
```
🚀 Server running on port 3000
```

## 📚 Estructura del Proyecto
```
backend/
├── src/
│   ├── config/              # Configuración de la aplicación
│   ├── controllers/         # Controladores (manejan requests/responses)
│   │   ├── auth.controller.js
│   │   └── tasks.controller.js
│   ├── services/            # Servicios (lógica de negocio)
│   │   ├── auth.service.js
│   │   └── tasks.service.js
│   ├── middlewares/         # Middlewares (auth, errores)
│   │   ├── auth.middleware.js
│   │   └── errorHandler.js
│   ├── routes/              # Definición de rutas
│   │   ├── auth.routes.js
│   │   └── tasks.routes.js
│   ├── utils/               # Utilidades (jwt, hash)
│   │   ├── jwt.js
│   │   └── hash.js
│   └── app.js               # Archivo principal de Express
├── prisma/
│   ├── schema.prisma        # Schema de la base de datos
│   └── dev.db               # Base de datos SQLite (generado)
├── .env                     # Variables de entorno (NO COMMITEAR)
├── .env.example             # Ejemplo de variables
├── .gitignore
└── package.json
```

## 🛣️ API Endpoints

### **Autenticación**

#### Registrar Usuario
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "123456",
  "name": "Usuario Test"
}
```

**Respuesta exitosa (201):**
```json
{
  "user": {
    "id": "uuid",
    "email": "usuario@example.com",
    "name": "Usuario Test",
    "createdAt": "2025-01-15T10:00:00.000Z",
    "updatedAt": "2025-01-15T10:00:00.000Z"
  },
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Iniciar Sesión
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "usuario@example.com",
  "password": "123456"
}
```

**Respuesta exitosa (200):**
```json
{
  "user": {
    "id": "uuid",
    "email": "usuario@example.com",
    "name": "Usuario Test"
  },
  "accessToken": "token_jwt",
  "refreshToken": "refresh_token_jwt"
}
```

#### Cerrar Sesión (Requiere Auth)
```http
POST /api/auth/logout
Authorization: Bearer {accessToken}
```

**Respuesta (200):**
```json
{
  "message": "User logged out successfully"
}
```

#### Obtener Perfil (Requiere Auth)
```http
GET /api/auth/profile
Authorization: Bearer {accessToken}
```

**Respuesta (200):**
```json
{
  "id": "uuid",
  "email": "usuario@example.com",
  "name": "Usuario Test",
  "createdAt": "2025-01-15T10:00:00.000Z",
  "updatedAt": "2025-01-15T10:00:00.000Z"
}
```

---

### **Tareas** (Todos requieren Auth)

#### Listar Tareas del Usuario
```http
GET /api/tasks
Authorization: Bearer {accessToken}
```

**Respuesta (200):**
```json
[
  {
    "id": "uuid",
    "title": "Implementar login",
    "description": "Crear sistema de autenticación",
    "status": "TODO",
    "createdAt": "2025-01-15T10:00:00.000Z",
    "updatedAt": "2025-01-15T10:00:00.000Z",
    "userId": "uuid"
  }
]
```

#### Crear Tarea
```http
POST /api/tasks
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "title": "Nueva tarea",
  "description": "Descripción opcional",
  "status": "TODO"
}
```

**Validaciones:**
- `title`: Obligatorio, mínimo 3 caracteres
- `description`: Opcional
- `status`: Opcional, valores válidos: `TODO`, `IN_PROGRESS`, `DONE`

**Respuesta (201):**
```json
{
  "id": "uuid",
  "title": "Nueva tarea",
  "description": "Descripción opcional",
  "status": "TODO",
  "createdAt": "2025-01-15T10:00:00.000Z",
  "updatedAt": "2025-01-15T10:00:00.000Z",
  "userId": "uuid"
}
```

#### Actualizar Tarea
```http
PUT /api/tasks/{id}
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "title": "Tarea actualizada",
  "description": "Nueva descripción",
  "status": "IN_PROGRESS"
}
```

**Respuesta (200):**
```json
{
  "id": "uuid",
  "title": "Tarea actualizada",
  "description": "Nueva descripción",
  "status": "IN_PROGRESS",
  "createdAt": "2025-01-15T10:00:00.000Z",
  "updatedAt": "2025-01-15T10:30:00.000Z",
  "userId": "uuid"
}
```

#### Eliminar Tarea
```http
DELETE /api/tasks/{id}
Authorization: Bearer {accessToken}
```

**Respuesta (204):** Sin contenido

---

## 📊 Resumen de Endpoints

| Método | Endpoint | Descripción | Auth | Body |
|--------|----------|-------------|------|------|
| POST | `/api/auth/register` | Registrar usuario | ❌ | email, password, name? |
| POST | `/api/auth/login` | Iniciar sesión | ❌ | email, password |
| POST | `/api/auth/logout` | Cerrar sesión | ✅ | - |
| GET | `/api/auth/profile` | Obtener perfil | ✅ | - |
| GET | `/api/tasks` | Listar tareas | ✅ | - |
| POST | `/api/tasks` | Crear tarea | ✅ | title, description?, status? |
| PUT | `/api/tasks/:id` | Actualizar tarea | ✅ | title?, description?, status? |
| DELETE | `/api/tasks/:id` | Eliminar tarea | ✅ | - |

## 🔐 Autenticación

La API usa **JWT (JSON Web Tokens)** para autenticación.

### Flow de Autenticación

1. Usuario se registra o hace login
2. API genera y devuelve:
   - `accessToken`: Token de acceso (válido 7 días)
   - `refreshToken`: Token de refresco (válido 30 días)
3. Cliente guarda los tokens
4. Cliente envía el `accessToken` en cada petición:
```
   Authorization: Bearer {accessToken}
```
5. Middleware `authMiddleware` verifica:
   - Token válido y no expirado
   - Sesión existe en la base de datos
   - Usuario existe
6. Si todo es válido, permite el acceso

### Seguridad

- ✅ Una sesión por usuario (login invalida sesiones anteriores)
- ✅ Contraseñas hasheadas con bcrypt (8 rounds)
- ✅ Tokens con expiración
- ✅ Sesiones almacenadas en BD (revocables)
- ✅ Validaciones en todas las entradas

## 🗄️ Base de Datos

### Schema de Prisma
```prisma
model User {
  id        String    @id @default(uuid())
  email     String    @unique
  name      String?
  password  String
  createdAt DateTime  @default(now())
  updatedAt DateTime  @updatedAt
  tasks     Task[]
  sessions  Session[]
}

model Session {
  id           String   @id @default(uuid())
  userId       String
  token        String   @unique
  refreshToken String?  @unique
  expiresAt    DateTime
  createdAt    DateTime @default(now())
  user         User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@index([token])
}

enum StatusTasks {
  TODO
  IN_PROGRESS
  DONE
}

model Task {
  id          String      @id @default(uuid())
  title       String
  description String?
  status      StatusTasks @default(TODO)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
  userId      String
  user        User        @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId])
  @@index([status])
}
```

### Relaciones

- `User` → `Task`: Un usuario tiene muchas tareas (1:N)
- `User` → `Session`: Un usuario tiene muchas sesiones (1:N)
- **onDelete: Cascade**: Al eliminar un usuario, se borran sus tareas y sesiones

## 🚨 Manejo de Errores

La API devuelve códigos HTTP estándar:

| Código | Descripción | Ejemplo |
|--------|-------------|---------|
| 200 | Éxito | Login correcto |
| 201 | Recurso creado | Usuario/tarea creada |
| 204 | Sin contenido | Tarea eliminada |
| 400 | Petición inválida | Validación fallida |
| 401 | No autorizado | Token inválido/expirado |
| 404 | No encontrado | Tarea no existe |
| 500 | Error del servidor | Error inesperado |

**Formato de error:**
```json
{
  "error": "Mensaje descriptivo del error"
}
```

## ⚙️ Scripts Disponibles
```bash
# Desarrollo
npm run dev              # Iniciar con nodemon (recarga automática)

# Producción
npm start                # Iniciar servidor

# Prisma
npx prisma studio        # Interfaz visual de la BD
npx prisma migrate dev   # Crear/aplicar migraciones
npx prisma generate      # Generar cliente de Prisma
npx prisma db push       # Sincronizar schema (sin migración)

# Utilidades
npx prisma migrate reset # Resetear BD (⚠️ elimina datos)
```

## 📦 Dependencias

### Producción
```json
{
  "express": "^4.18.2",
  "prisma": "^5.x",
  "@prisma/client": "^5.x",
  "bcryptjs": "^2.4.3",
  "jsonwebtoken": "^9.0.2",
  "cors": "^2.8.5",
  "dotenv": "^16.3.1"
}
```

### Desarrollo
```json
{
  "nodemon": "^3.x"
}
```

## 🐛 Troubleshooting

### Error: "prisma command not found"
```bash
npm install prisma --save-dev
npx prisma generate
```

### Error: "Port 3000 already in use"
```bash
# Opción 1: Cambiar puerto en .env
PORT=3001

# Opción 2: Matar proceso en el puerto
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9
```


## 🧪 Testing (Opcional)
```bash
# Instalar dependencias de testing
npm install --save-dev jest supertest

# Ejecutar tests
npm test
```


## 📄 Licencia

MIT

---