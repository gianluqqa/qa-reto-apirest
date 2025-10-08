# 🚀 API REST de Usuarios - Fastify + TypeScript

Una **API REST completa** construida con [Fastify](https://fastify.dev/) y TypeScript que demuestra las mejores prácticas de desarrollo backend, incluyendo validación de datos, manejo de errores, testing automatizado y arquitectura limpia.

## 📋 Tabla de Contenidos

- [Características](#-características)
- [Tecnologías Utilizadas](#-tecnologías-utilizadas)
- [Instalación y Configuración](#-instalación-y-configuración)
- [Ejecución del Proyecto](#-ejecución-del-proyecto)
- [Testing Automatizado](#-testing-automatizado)
- [Documentación de la API](#-documentación-de-la-api)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Desarrollo](#-desarrollo)

## ✨ Características

- 🚀 **Servidor rápido y ligero** usando Fastify
- 🔒 **Validación robusta** con JSON Schema
- 🌐 **CORS habilitado** para acceso desde navegadores
- 📊 **Respuestas estandarizadas** con `ApiResponse<T>`
- 🛡️ **Manejo global de errores**
- 🧪 **Testing automatizado** con Jest
- 📝 **Código limpio** siguiendo principios SOLID
- 🏗️ **Arquitectura escalable** y mantenible

### Validaciones Implementadas

- ✅ IDs válidos (1-999)
- ✅ Máximo 999 usuarios
- ✅ Formato de email válido
- ✅ Campos requeridos
- ✅ Prevención de emails duplicados

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Node.js** | 18+ | Runtime de JavaScript |
| **TypeScript** | 5+ | Tipado estático |
| **Fastify** | 5.6.0 | Framework web |
| **Jest** | 30.2.0 | Testing framework |
| **ESLint** | 9.35.0 | Linting de código |
| **Prettier** | 3.6.2 | Formateo de código |

## 🚀 Instalación y Configuración

### Prerrequisitos

- **Node.js** 18 o superior
- **npm** o **pnpm** (recomendado)

### Pasos de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/gianluqqa/qa-reto-apirest.git
   cd apirest
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   

3. **Verificar la instalación:**
   ```bash
   npm run test
   ```

## ▶️ Ejecución del Proyecto

### Modo Desarrollo
```bash
npm run dev
```
- Servidor en: `http://localhost:3001`
- Recarga automática con `tsx watch`

### Modo Producción
```bash
npm run build
npm start
```

### Otros Comandos Útiles
```bash
# Linting
npm run lint

# Formateo de código
npm run format

# Testing en modo watch
npm run test:watch
```

## 🧪 Testing Automatizado

El proyecto incluye **4 pruebas automatizadas** que cubren:

### ✅ Casos de Prueba Implementados

1. **Creación de Usuario** - Verifica POST exitoso
2. **Eliminación de Usuario Inexistente** - Manejo de errores 404
3. **Validación de Email** - Rechazo de emails inválidos
4. **Actualización de Usuario** - Flujo completo PUT

### Ejecutar Tests
```bash
# Ejecutar todas las pruebas
npm test

# Modo watch (desarrollo)
npm run test:watch

# Con cobertura
npm test -- --coverage
```

### Resultado Esperado
```
PASS test/users.test.ts
  API Users
    ✓ POST /users should create a user (75ms)
    ✓ DELETE /users/:id should fail for non-existent user (2ms)
    ✓ POST /users should validate email format and reject invalid emails (12ms)
    ✓ PUT /users/:id should update user successfully (5ms)

Test Suites: 1 passed, 1 total
Tests:       4 passed, 4 total
```

## 📡 Documentación de la API

### Base URL
```
http://localhost:3001
```

### Endpoints Disponibles

#### 1. Health Check
```http
GET /
```
**Respuesta:**
```json
{
  "success": true,
  "message": "Server works",
  "data": null
}
```

#### 2. Listar Usuarios
```http
GET /users
```
**Respuesta:**
```json
{
  "success": true,
  "message": "List of users",
  "data": [
    { "id": 1, "name": "Juan", "email": "juan@ejemplo.com" }
  ]
}
```

#### 3. Crear Usuario
```http
POST /users
Content-Type: application/json

{
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com"
}
```
**Respuesta Exitosa (201):**
```json
{
  "success": true,
  "message": "User created successfully",
  "data": { "id": 1, "name": "Juan Pérez", "email": "juan@ejemplo.com" }
}
```

#### 4. Actualizar Usuario
```http
PUT /users/:id
Content-Type: application/json

{
  "name": "Juan Carlos",
  "email": "juancarlos@ejemplo.com"
}
```
**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": { "id": 1, "name": "Juan Carlos", "email": "juancarlos@ejemplo.com" }
}
```

#### 5. Eliminar Usuario
```http
DELETE /users/:id
```
**Respuesta Exitosa (200):**
```json
{
  "success": true,
  "message": "User deleted successfully",
  "data": { "id": 1, "name": "Juan", "email": "juan@ejemplo.com" }
}
```

### Códigos de Error

| Código | Descripción |
|--------|-------------|
| **400** | Bad Request - Datos inválidos |
| **404** | Not Found - Usuario no encontrado |
| **409** | Conflict - Email ya registrado |
| **500** | Internal Server Error - Error del servidor |

## 📁 Estructura del Proyecto

```
apirest/
├── src/                    # Código fuente
│   ├── app.ts              # Configuración de Fastify
│   ├── main.ts             # Punto de entrada
│   ├── type.ts             # Definiciones de tipos
│   ├── response.ts         # Utilidades de respuesta
│   ├── user.service.ts     # Lógica de negocio
│   └── user.schema.ts      # Esquemas de validación
├── test/                   # Pruebas automatizadas
│   └── users.test.ts       # Tests de la API
├── docs/                   # Documentación
│   ├── api.yaml           # Especificación OpenAPI
│   └── documentation.md   # Documentación detallada
├── evidences/             # Evidencias de testing
├── package.json           # Dependencias y scripts
├── tsconfig.json          # Configuración TypeScript
├── jest.config.cjs        # Configuración Jest
└── README.md              # Este archivo
```

## 🔧 Desarrollo

### Configuración del Entorno

1. **Variables de Entorno:**
   ```bash
   # Crear archivo .env (opcional)
   PORT=3001
   NODE_ENV=development
   ```

2. **Configuración de TypeScript:**
   - Compilación a ES6 modules
   - Strict mode habilitado
   - Path mapping configurado

3. **Configuración de ESLint:**
   - Reglas estrictas habilitadas
   - Formato consistente
   - Detección de errores

### Flujo de Desarrollo

1. **Hacer cambios** en el código
2. **Ejecutar tests** para verificar funcionalidad
3. **Ejecutar linter** para mantener calidad
4. **Formatear código** con Prettier
5. **Commit y push** de cambios

### Scripts Disponibles

```json
{
  "dev": "tsx watch src/main.ts",           // Desarrollo con recarga
  "build": "rimraf lib && tsc",             // Compilación
  "start": "node lib/main.js",             // Ejecución producción
  "test": "cross-env NODE_ENV=test jest",  // Testing
  "lint": "eslint src",                     // Linting
  "format": "prettier --write ."           // Formateo
}
```

## 🎯 Características Técnicas Destacadas

- **Arquitectura Limpia**: Separación clara de responsabilidades
- **Validación Robusta**: Esquemas JSON Schema para todos los endpoints
- **Manejo de Errores**: Respuestas consistentes y informativas
- **Testing Comprehensivo**: Cobertura de casos exitosos y de error
- **Código Mantenible**: Comentarios claros y estructura organizada
- **Performance**: Fastify para máxima velocidad
- **Escalabilidad**: Fácil extensión para nuevas funcionalidades

## 👨‍💻 Desarrollador

**Gian Luca Caravone**

Este proyecto fue desarrollado como demostración de habilidades técnicas para aplicaciones de desarrollo backend.

---

**¡Gracias por revisar mi proyecto!** 🚀