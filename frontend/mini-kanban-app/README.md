# MiniKanban - Frontend

Aplicación web moderna de tablero Kanban desarrollada con Angular 17, utilizando Standalone Components, Angular Material y arquitectura Atomic Design.

## 🚀 Tecnologías

- **Angular 17** - Framework (Standalone Components)
- **TypeScript 5.2** - Lenguaje
- **Angular Material 17** - Componentes UI
- **Angular CDK** - Drag & Drop
- **RxJS 7** - Programación reactiva
- **SCSS** - Pre-procesador CSS

## 📋 Requisitos Previos

- Node.js 18 o superior
- npm o yarn
- Angular CLI 17 (opcional, pero recomendado)
- Backend corriendo en `http://localhost:3000`

## 🔧 Instalación

### 1. Instalar Angular CLI (opcional)
```bash
npm install -g @angular/cli@17
```

### 2. Instalar dependencias
```bash
cd frontend/mini-kanban-app
npm install
```

### 3. Verificar configuración del backend

El frontend está configurado para conectarse a `http://localhost:3000`.

Si tu backend usa otro puerto, edita estas líneas:

**src/app/core/services/tasks.service.ts:**
```typescript
private apiUrl = 'http://localhost:3000/api/tasks';
```

**src/app/core/services/auth.service.ts:**
```typescript
private apiUrl = 'http://localhost:3000/api/auth';
```

### 4. Iniciar servidor de desarrollo
```bash
ng serve
# o
npm start
```

La aplicación estará disponible en: **http://localhost:4200**

El navegador se recargará automáticamente cuando hagas cambios.

## 📚 Estructura del Proyecto (Atomic Design)
```
src/app/
├── core/                           # Núcleo de la aplicación
│   ├── guards/                     # Guards de protección de rutas
│   │   ├── auth.guard.ts           # Protege rutas privadas
│   │   └── public.guard.ts         # Protege rutas públicas (login/register)
│   ├── interceptors/               # HTTP Interceptors
│   │   └── auth.interceptor.ts     # Agrega token JWT automáticamente
│   ├── models/                     # Interfaces y tipos TypeScript
│   │   ├── task.model.ts           # Modelo de tarea
│   │   └── user.model.ts           # Modelo de usuario
│   └── services/                   # Servicios globales
│       ├── auth.service.ts         # Gestión de autenticación
│       └── tasks.service.ts        # CRUD de tareas
│
├── features/                       # Módulos por feature
│   ├── auth/                       # Feature de autenticación
│   │   ├── login/                  # Componente de login
│   │   │   └── login.component.ts
│   │   └── register/               # Componente de registro
│   │       └── register.component.ts
│   │
│   └── kanban/                     # Feature del tablero Kanban
│       ├── kanban-board/           # 🔷 Organismo - Tablero completo
│       │   └── kanban-board.component.ts
│       ├── kanban-column/          # 🔶 Molécula - Columna del tablero
│       │   └── kanban-column.component.ts
│       ├── task-card/              # 🔸 Átomo - Tarjeta de tarea
│       │   └── task-card.component.ts
│       └── task-form-dialog/       # Modal de formulario
│           └── task-form-dialog.component.ts
│
├── shared/                         # Componentes compartidos
│   └── components/                 # Componentes reutilizables
│
├── app.component.ts                # Componente raíz
├── app.config.ts                   # Configuración de la app
└── app.routes.ts                   # Definición de rutas
```

### 🏗️ Atomic Design

La aplicación sigue el patrón **Atomic Design**:

- **🔸 Átomos**: Componentes básicos (`TaskCard`)
- **🔶 Moléculas**: Grupos de átomos (`KanbanColumn`)
- **🔷 Organismos**: Grupos de moléculas (`KanbanBoard`)
- **📱 Pages**: Vistas completas (componentes de rutas)

## 🎨 Características

### ✅ Autenticación
- [x] Registro de usuarios con validación
- [x] Login con JWT
- [x] Logout con confirmación
- [x] Guards de rutas (protección automática)
- [x] Interceptor HTTP (token automático en requests)
- [x] Persistencia en localStorage
- [x] Manejo de sesiones expiradas

### ✅ Gestión de Tareas
- [x] Crear tareas con formulario reactivo
- [x] Editar tareas existentes
- [x] Eliminar tareas con confirmación
- [x] Mover tareas entre columnas (Drag & Drop)
- [x] Estados: TODO, IN_PROGRESS, DONE
- [x] Actualización en tiempo real
- [x] Validaciones (título mínimo 3 caracteres)

### ✅ UI/UX
- [x] Diseño responsive (mobile-first)
- [x] Angular Material Design
- [x] Drag & Drop fluido y animado
- [x] Notificaciones toast (éxito/error)
- [x] Loading states (spinners)
- [x] Animaciones suaves
- [x] Tema moderno (Indigo/Pink)
- [x] Menú de usuario
- [x] Estados vacíos informativos

## 🛣️ Rutas de la Aplicación

| Ruta | Componente | Descripción | Guard | Acceso |
|------|-----------|-------------|-------|--------|
| `/` | KanbanBoard | Tablero principal de tareas | `authGuard` | Solo usuarios autenticados |
| `/login` | Login | Iniciar sesión | `publicGuard` | Solo usuarios NO autenticados |
| `/register` | Register | Crear cuenta | `publicGuard` | Solo usuarios NO autenticados |
| `**` | - | Redirige a `/` | - | - |

### Comportamiento de Guards

**AuthGuard** (`authGuard`):
- ✅ Permite acceso si el usuario está autenticado
- ❌ Redirige a `/login` si NO está autenticado
- 💾 Guarda la URL destino en `returnUrl` para redirigir después del login

**PublicGuard** (`publicGuard`):
- ✅ Permite acceso si el usuario NO está autenticado
- ❌ Redirige a `/` si YA está autenticado
- 🎯 Evita que usuarios logueados accedan al login/register

## 🔐 Sistema de Autenticación

### Flow Completo
```
1. Usuario va a /register o /login
   ↓
2. Formulario valida datos (Reactive Forms)
   ↓
3. AuthService envía petición al backend
   ↓
4. Backend devuelve: { user, accessToken, refreshToken }
   ↓
5. AuthService guarda en localStorage:
   - accessToken
   - refreshToken
   - currentUser (objeto JSON)
   ↓
6. BehaviorSubject emite nuevo usuario
   ↓
7. Router navega a / (tablero)
   ↓
8. AuthInterceptor agrega token a TODAS las peticiones HTTP
   ↓
9. Usuario puede usar la app normalmente
   ↓
10. Al hacer logout:
    - Se llama a /api/auth/logout
    - Se limpia localStorage
    - Se redirige a /login
```

### Servicios Principales

#### **AuthService**
```typescript
// Métodos públicos
login(data: LoginRequest): Observable<AuthResponse>
register(data: RegisterRequest): Observable<AuthResponse>
logout(): Observable<any>
isAuthenticated(): boolean
getCurrentUser(): User | null
getToken(): string | null
getProfile(): Observable<User>

// Observable para suscribirse a cambios de usuario
currentUser$: Observable<User | null>
```

**Ejemplo de uso:**
```typescript
constructor(private authService: AuthService) {
  // Suscribirse a cambios de usuario
  this.authService.currentUser$.subscribe(user => {
    if (user) {
      console.log('Usuario logueado:', user.email);
    }
  });
}

// Login
this.authService.login({ email, password }).subscribe({
  next: (response) => {
    console.log('Login exitoso');
    this.router.navigate(['/']);
  },
  error: (error) => {
    console.error('Error al loguearse', error);
  }
});
```

#### **TasksService**
```typescript
// Métodos públicos
getAllTasks(): Observable<Task[]>
createTask(task: CreateTaskDto): Observable<Task>
updateTask(id: string, task: UpdateTaskDto): Observable<Task>
deleteTask(id: string): Observable<void>
```

**Ejemplo de uso:**
```typescript
// Crear tarea
this.tasksService.createTask({
  title: 'Nueva tarea',
  description: 'Descripción',
  status: 'TODO'
}).subscribe({
  next: (task) => console.log('Tarea creada:', task),
  error: (error) => console.error('Error:', error)
});

// Actualizar estado
this.tasksService.updateTask(taskId, { 
  status: 'IN_PROGRESS' 
}).subscribe();
```

### Interceptors

#### **AuthInterceptor**

Intercepta **todas** las peticiones HTTP y agrega automáticamente el header de autorización:
```typescript
// Antes
GET http://localhost:3000/api/tasks

// Después (automático)
GET http://localhost:3000/api/tasks
Headers: {
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

Solo agrega el token si:
- ✅ Existe un token en localStorage
- ✅ La URL es del backend (contiene `localhost:3000`)

## 🎯 Componentes Principales

### **KanbanBoardComponent** (Organismo)

Componente principal que orquesta todo el tablero Kanban.

**Responsabilidades:**
- Cargar tareas del usuario al inicializar
- Organizar tareas por estado (TODO, IN_PROGRESS, DONE)
- Abrir modals para crear/editar tareas
- Manejar eliminación con confirmación
- Gestionar Drag & Drop entre columnas
- Actualizar estado en backend al mover tareas
- Mostrar información del usuario
- Manejar logout

**Propiedades:**
```typescript
loading: boolean              // Estado de carga
todoTasks: Task[]            // Tareas en TODO
inProgressTasks: Task[]      // Tareas en IN_PROGRESS
doneTasks: Task[]            // Tareas en DONE
currentUserEmail: string     // Email del usuario actual
currentUserName: string      // Nombre del usuario actual
```

**Métodos clave:**
```typescript
loadTasks()                  // Carga todas las tareas
organizeTasks(tasks)         // Separa tareas por estado
openCreateDialog()           // Abre modal de crear
openEditDialog(task)         // Abre modal de editar
deleteTask(taskId)           // Elimina tarea
onTaskDropped(event)         // Maneja drag & drop
logout()                     // Cierra sesión
```

---

### **KanbanColumnComponent** (Molécula)

Representa una columna del tablero (TODO, IN_PROGRESS, DONE).

**Inputs:**
```typescript
@Input() title: string              // Título de la columna
@Input() listId: string             // ID único para CDK
@Input() tasks: Task[]              // Array de tareas
@Input() connectedLists: string[]   // IDs de columnas conectadas
```

**Outputs:**
```typescript
@Output() taskDropped               // Evento cuando se suelta tarea
@Output() editTask                  // Evento de editar
@Output() deleteTask                // Evento de eliminar
```

**Características:**
- Muestra contador de tareas
- Área de drop con CDK
- Estado vacío informativo
- Scroll automático si hay muchas tareas

---

### **TaskCardComponent** (Átomo)

Tarjeta individual de tarea, el componente más básico.

**Inputs:**
```typescript
@Input() task: Task                 // Datos de la tarea
```

**Outputs:**
```typescript
@Output() edit                      // Emite tarea a editar
@Output() delete                    // Emite ID de tarea
```

**Características:**
- Muestra título, descripción y fecha
- Botones de editar y eliminar
- Efecto hover con animación
- Formato de fecha localizado (español)

---

### **TaskFormDialogComponent**

Modal para crear o editar tareas con formulario reactivo.

**Data Input:**
```typescript
{
  mode: 'create' | 'edit',
  task?: Task                       // Solo en modo edit
}
```

**Formulario:**
```typescript
- title: string (requerido, min 3 caracteres)
- description: string (opcional)
- status: TaskStatus (requerido, default: TODO)
```

**Validaciones:**
- Título obligatorio con mínimo 3 caracteres
- Estado debe ser válido (TODO, IN_PROGRESS, DONE)
- Formulario reactivo con feedback visual

---

### **LoginComponent**

Formulario de inicio de sesión.

**Formulario:**
```typescript
- email: string (requerido, formato email)
- password: string (requerido)
```

**Características:**
- Validación en tiempo real
- Loading state durante login
- Mensajes de error del backend
- Redirige a `returnUrl` después del login
- Link a registro

---

### **RegisterComponent**

Formulario de registro de usuario.

**Formulario:**
```typescript
- name: string (opcional)
- email: string (requerido, formato email)
- password: string (requerido, min 6 caracteres)
- confirmPassword: string (requerido, debe coincidir)
```

**Características:**
- Validador personalizado para confirmar contraseña
- Validación en tiempo real
- Loading state durante registro
- Auto-login después de registro exitoso
- Link a login

## 🎨 Estilos y Theming

### Tema de Angular Material

Se usa el tema **Indigo/Pink** pre-construido:
```scss
// src/styles.scss
@import '@angular/material/prebuilt-themes/indigo-pink.css';
```

### Colores principales

- **Primary**: Indigo (#3f51b5)
- **Accent**: Pink
- **Warn**: Red (#f44336)
- **Success**: Green (#4caf50)

### Clases de utilidad personalizadas
```scss
// Notificaciones
.snack-success {
  background-color: #4caf50 !important;
  color: white !important;
}

.snack-error {
  background-color: #f44336 !important;
  color: white !important;
}
```

### Responsive Design

La aplicación es completamente responsive:
```scss
// Breakpoints principales
@media (max-width: 768px) {
  // Columnas en vertical en móvil
  .board-container {
    flex-direction: column;
  }
  
  // Ocultar info de usuario en móvil
  .user-info {
    display: none;
  }
}
```

## ⚙️ Scripts Disponibles
```bash
# Desarrollo
ng serve                    # Servidor dev (http://localhost:4200)
ng serve --open             # Abre el navegador automáticamente
ng serve --port 4300        # Cambiar puerto

# Build
ng build                    # Build de desarrollo
ng build --configuration production   # Build optimizado de producción

# Testing
ng test                     # Tests unitarios (Karma)
ng test --code-coverage     # Tests con cobertura
ng e2e                      # Tests end-to-end

# Code Quality
ng lint                     # Linter (ESLint)

# Generadores
ng generate component <name> --standalone
ng generate service <name>
ng generate guard <name> --functional
ng generate interceptor <name> --functional

# Utilidades
ng version                  # Ver versiones
ng update                   # Actualizar dependencias
```


## 📦 Dependencias Principales

### Producción
```json
{
  "@angular/animations": "^17.x",
  "@angular/cdk": "^17.x",
  "@angular/common": "^17.x",
  "@angular/compiler": "^17.x",
  "@angular/core": "^17.x",
  "@angular/forms": "^17.x",
  "@angular/material": "^17.x",
  "@angular/platform-browser": "^17.x",
  "@angular/router": "^17.x",
  "rxjs": "~7.8.0",
  "tslib": "^2.3.0",
  "zone.js": "~0.14.2"
}
```

### Desarrollo
```json
{
  "@angular-devkit/build-angular": "^17.x",
  "@angular/cli": "^17.x",
  "@angular/compiler-cli": "^17.x",
  "typescript": "~5.2.2"
}
```

## 🚀 Build y Despliegue

### Build de Producción
```bash
ng build --configuration production
```

Genera archivos optimizados en `dist/mini-kanban-app/`:
- ✅ Minificación de código
- ✅ Tree-shaking (elimina código no usado)
- ✅ Lazy loading
- ✅ AOT compilation
- ✅ Sourcemaps opcionales

## 🐛 Troubleshooting

### Error: "Cannot find module '@angular/material'"
```bash
ng add @angular/material
```

### Error: "localStorage is not defined"

Esto pasa si SSR está habilitado. Verifica en `angular.json`:
```json
{
  "server": false  // SSR deshabilitado
}
```


### Error: Backend no responde
```bash
# Verificar que backend está corriendo
curl http://localhost:3000/api/tasks

# Ver consola del navegador (F12)
# Buscar errores de CORS o network
```


## 🧪 Testing
```bash
# Tests unitarios
ng test
# o puedes usar npx ng test

# Tests con cobertura
ng test --code-coverage
# o puedes usar npx ng test --code-coverage

# Ver reporte de cobertura
open coverage/index.html
```

**Estructura de tests:**
```
src/app/
├── core/
│   ├── services/
│   │   ├── auth.service.spec.ts
│   │   └── tasks.service.spec.ts
│   └── guards/
│       └── auth.guard.spec.ts
└── features/
    └── kanban/
        └── kanban-board/
            └── kanban-board.component.spec.ts
```

## 📊 Performance

### Optimizaciones Implementadas

- ✅ **Lazy Loading**: Componentes cargados bajo demanda
- ✅ **TrackBy en loops**: `@for (task of tasks; track task.id)`
- ✅ **Standalone Components**: Bundle más pequeño
- ✅ **Tree-shaking**: Código no usado eliminado en build

### Métricas típicas

- **First Contentful Paint**: ~1.5s
- **Time to Interactive**: ~2.5s
- **Bundle size (gzipped)**: ~150-200KB

## 🔒 Seguridad

### Implementaciones

✅ **XSS Protection**: Angular sanitiza automáticamente  
✅ **Guards**: Rutas protegidas  
✅ **Token en localStorage**: No ideal pero funcional  
✅ **HTTPS**: Recomendado en producción



## 📄 Licencia

MIT

---
