export default function Availability({ book }) {
  const { available_copies: available } = book;

  if (available === 0) {
    return <span className="mark mark-warn">Prestado</span>;
  }

  return <span className="mark">{available === 1 ? 'Disponible' : `${available} disponibles`}</span>;
}
