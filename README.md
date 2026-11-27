*Biblioteca · Parcial 2 · Aplicaciones Híbridas*

Aplicación MERN (MongoDB, Express, React y Node.js) para gestionar un catálogo de libros y autores, con registro e inicio de sesión de usuarios.

- Los usuarios registrados pueden ver los libros y autores, buscar por título y filtrar por género.
- El administrador además puede crear, editar y eliminar libros y autores, y cambiar el rol de los usuarios.

El proyecto tiene dos carpetas: back (API REST con Express y MongoDB) y front (aplicación React con Vite).

*Cómo levantar el proyecto*

Requisitos: Node.js 20.6 o superior** y una base MongoDB (local o Atlas).

1. Backend

Crear el archivo `back/.env` (se entrega aparte):

env
PORT=2026
MONGO_URI=mongodb+srv://USUARIO:PASSWORD@cluster.xxxxx.mongodb.net/
MONGO_DB=biblioteca
JWT_SECRET=una-clave-secreta


Luego, en una terminal:

cd back
npm install
npm run seed
npm run dev


npm run seed - crea el usuario administrador y carga libros y autores de ejemplo. Alcanza con correrlo una vez.

2. Frontend

Crear el archivo front/.env.development (se entrega aparte):

env
VITE_API_URL=http://localhost:2026/api


Luego, en otra terminal:

cd front
npm install
npm run dev


Abrir **http://localhost:5173**.

3. Ingresar

**ADMIN**

email:    admin@biblioteca.com
password: Admin1234@


**USUARIO**

email: usuario@gmail.com
password: Usuario123@
