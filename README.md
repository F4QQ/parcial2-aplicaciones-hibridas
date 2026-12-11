# Biblioteca · Final · Aplicaciones Híbridas

Aplicación MERN (MongoDB, Express, React y Node.js) para gestionar un catálogo de **libros** y **autores**, con registro e inicio de sesión de **usuarios**.

- **FrontOffice (parte pública):** cualquier visitante puede ver los libros y autores, buscar por título y filtrar por género, sin iniciar sesión.
- **BackOffice (administración):** en `/admin`, el administrador crea, edita y elimina libros y autores, y gestiona los usuarios (cambiar rol o eliminar). Esta sección está protegida con `PrivateRoute`.

El proyecto tiene dos carpetas: `back` (API REST con Express y MongoDB) y `front` (aplicación React con Vite).

## Sitio publicado

- Frontend: https://ID-DEL-PROYECTO-FIREBASE.web.app
- API: https://NOMBRE-DEL-SERVICIO.onrender.com/api

## Cómo levantar el proyecto en local

Requisitos: **Node.js 20.6 o superior** y una base **MongoDB** (local o Atlas).

### 1. Backend

Crear el archivo `back/.env` (se entrega aparte):

```env
PORT=2026
MONGO_URI=mongodb+srv://USUARIO:PASSWORD@cluster.xxxxx.mongodb.net/
MONGO_DB=biblioteca
JWT_SECRET=una-clave-secreta
```

Luego, en una terminal:

```bash
cd back
npm install
npm run seed
npm run dev
```

`npm run seed` crea el usuario administrador y carga libros y autores de ejemplo. Alcanza con correrlo una vez.

### 2. Frontend

Crear el archivo `front/.env.development` (se entrega aparte):

```env
VITE_API_URL=http://localhost:2026/api
```

Luego, en otra terminal:

```bash
cd front
npm install
npm run dev
```

Abrir **http://localhost:5173**.

## Deploy

- **Base de datos:** MongoDB Atlas, con el acceso de red en *Allow access from anywhere*.
- **Backend:** Render (Web Service). Root Directory `back`, Build Command `npm install`, Start Command `npm start`. Las variables `MONGO_URI`, `MONGO_DB` y `JWT_SECRET` se cargan en *Environment* del servicio.
- **Frontend:** Firebase Hosting. Crear `front/.env.production` con la URL de la API publicada y luego:

```bash
cd front
npm run build
firebase deploy
```

## Usuarios para ingresar

**Administrador**

```
email:    admin@biblioteca.com
password: Admin1234@
```

**Usuario**

```
email:    usuario@gmail.com
password: Usuario123@
```
