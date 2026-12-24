import { useState } from 'react';
import Icon from './Icon.jsx';

export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <span className="password">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="icon-btn"
        aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
        aria-pressed={visible}
        onClick={() => setVisible(!visible)}
      >
        <Icon name="ver" />
      </button>
    </span>
  );
}
