import { useEffect } from 'react';
import Icon from './Icon.jsx';

export default function CategoryDrawer({ categories, selected, onSelect, onClose }) {
  const total = categories.reduce((sum, category) => sum + category.books_count, 0);
  const options = [{ id: '', name: 'Todas', books_count: total }, ...categories];

  useEffect(() => {
    const handleKey = (event) => event.key === 'Escape' && onClose();
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  function handleSelect(id) {
    onSelect(id);
    // En el móvil el cajón tapa los libros
    if (window.matchMedia('(max-width: 800px)').matches) onClose();
  }

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} />
      <aside className="drawer" id="categorias" aria-label="Categorías">
        <div className="drawer-head">
          <Icon name="libroAbierto" />
          Categorías
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Cerrar categorías">
            <Icon name="cerrar" />
          </button>
        </div>
        {options.map((category) => (
          <button
            type="button"
            key={category.id}
            className="drawer-item"
            aria-pressed={String(category.id) === selected}
            onClick={() => handleSelect(String(category.id))}
          >
            <span>{category.name}</span>
            {category.books_count}
          </button>
        ))}
      </aside>
    </>
  );
}
