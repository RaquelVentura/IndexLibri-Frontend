import Icon from './Icon.jsx';

export default function CategoryButton({ open, onClick }) {
  return (
    <button type="button" className="btn btn-line btn-paper" aria-expanded={open} aria-controls="categorias" onClick={onClick}>
      <Icon name={open ? 'libroAbierto' : 'libroCerrado'} />
      Categorías
    </button>
  );
}
