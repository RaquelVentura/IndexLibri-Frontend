# IndexLibri — Frontend (React + Vite)

Interfaz web para la Biblioteca Ventura, consumiendo la API de Laravel.

## Requisitos

- Node.js 18+

## Instalación

```bash
npm install
cp .env.example .env
npm run dev
```

Asegúrate de que `VITE_API_URL` en `.env` apunte al backend Laravel (por defecto `http://localhost:8000/api`).

## Estructura

- `src/api/http.js`: cliente Axios con interceptor de token Bearer.
- `src/context/AuthContext.jsx`: estado global de sesión (login/logout/usuario actual).
- `src/routes/ProtectedRoute.jsx`: protege rutas según autenticación y rol.
- `src/pages/Login.jsx`: inicio de sesión.
- `src/pages/Books.jsx`: catálogo de libros; CRUD para administrador/encargado, solicitud de préstamo para clientes.
- `src/pages/Loans.jsx`: listado de préstamos (propios para clientes, todos para staff) y registro de devoluciones.
- `src/pages/Users.jsx`: gestión de usuarios (solo administrador).

## Roles y accesos en el frontend

- `cliente`: ve el catálogo, solicita préstamos, ve sus propios préstamos.
- `encargado`: además, crea/edita/elimina libros y categorías, y marca préstamos como devueltos.
- `administrador`: acceso total, incluye gestión de usuarios.
