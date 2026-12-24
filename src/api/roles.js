export const ROLES = [
  { id: 3, name: 'cliente', label: 'Cliente', description: 'Busca libros y solicita préstamos.' },
  { id: 2, name: 'encargado', label: 'Encargado', description: 'También administra libros y préstamos.' },
  { id: 1, name: 'administrador', label: 'Administrador', description: 'Además crea y desactiva usuarios.' },
];

export function roleLabel(name) {
  return ROLES.find((role) => role.name === name)?.label ?? name;
}

export function initials(name = '') {
  const words = name.trim().split(/\s+/);
  return ((words[0]?.[0] ?? '') + (words[1]?.[0] ?? words[0]?.[1] ?? '')).toUpperCase();
}
