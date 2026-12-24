import { useEffect, useRef } from 'react';

export default function Dialog({ title, onClose, children, centered = false }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      className={`dialog ${centered ? 'dialog-centered' : ''}`}
      aria-labelledby="dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onMouseDown={(event) => event.target === ref.current && onClose()}
    >
      <div className="dialog-body">
        {centered && (
          <svg viewBox="0 0 200 200" className="dialog-logo" aria-hidden="true">
            <use href="#logo" />
          </svg>
        )}
        <h2 id="dialog-title">{title}</h2>
        {children}
      </div>
    </dialog>
  );
}
