import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';

// Busca mientras se escribe, con una pausa corta para no pedir en cada letra
export default function SearchBox({ value, onChange, autoFocus = false, placeholder = 'Título, autor o ISBN' }) {
  const [text, setText] = useState(value);

  useEffect(() => setText(value), [value]);

  useEffect(() => {
    if (text.trim() === value) return undefined;
    const timer = setTimeout(() => onChange(text.trim()), 300);
    return () => clearTimeout(timer);
  }, [text]);

  return (
    <label className="search">
      <Icon name="buscar" />
      <input
        type="search"
        aria-label="Buscar libros"
        placeholder={placeholder}
        value={text}
        autoFocus={autoFocus}
        onChange={(event) => setText(event.target.value)}
      />
    </label>
  );
}
