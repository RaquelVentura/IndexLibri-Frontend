const PATHS = {
  buscar: <><circle cx="11" cy="11" r="7" /><path d="M16 16l5 5" /></>,
  libroCerrado: <path d="M19 17V3H7a2.500 2.500 0 0 0-2.500 2.500v13A2.500 2.500 0 0 0 7 21h12v-4H7a2.500 2.500 0 0 0-2.500 1.800M9 7h6" />,
  libroAbierto: <path d="M12 6.500C9.500 4.500 6 4 2 4.500v14c4-.500 7.500 0 10 2 2.500-2 6-2.500 10-2v-14c-4-.500-7.500 0-10 2zM12 6.500v14" />,
  cerrar: <path d="M5 5l14 14M19 5L5 19" />,
  libros: <path d="M5 4h5v16H5zM10 4h4v16h-4zM15 5l4-1 3 15-4 1z" />,
  prestamos: <path d="M4 8h13l-4-4M20 16H7l4 4" />,
  usuarios: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-5 4-7 8-7s7 2 8 7" /></>,
  mas: <path d="M12 5v14M5 12h14" />,
  volver: <path d="M15 5l-7 7 7 7" />,
  ver: <><path d="M2 12c5-8 15-8 20 0-5 8-15 8-20 0z" /><circle cx="12" cy="12" r="3" /></>,
  camara: <><path d="M3 7h4l2-3h6l2 3h4v13H3z" /><circle cx="12" cy="13" r="4" /></>,
};

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {PATHS[name]}
    </svg>
  );
}
