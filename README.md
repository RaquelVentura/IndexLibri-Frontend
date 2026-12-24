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
- `src/pages/Catalog.jsx`, `BookDetail.jsx` y `MyLoans.jsx`: vistas del lector.
- `src/pages/ManageBooks.jsx`, `BookEditor.jsx` y `ManageLoans.jsx`: vistas de administrador y encargado.
- `src/pages/Books.jsx` y `Loans.jsx`: eligen la vista según el rol.
- `src/pages/Users.jsx` y `NewUser.jsx`: gestión de usuarios (solo administrador).
- `src/components/Sprite.jsx`: el torogoz, el logo y las hojas, dibujados en SVG.
- `src/components/Cover.jsx`: la foto del libro o, si no tiene, una portada con su título y autor.

## Roles y accesos en el frontend

- `cliente`: ve el catálogo, solicita préstamos, ve sus propios préstamos.
- `encargado`: además, crea/edita/elimina libros y categorías, y marca préstamos como devueltos.
- `administrador`: acceso total, incluye gestión de usuarios.
