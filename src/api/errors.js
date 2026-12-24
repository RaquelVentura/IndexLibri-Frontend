export function errorMessage(error, fallback = 'No se pudo completar la acción. Inténtalo de nuevo.') {
  if (!error.response) {
    return 'No hay conexión con la biblioteca. Revisa que esté encendida e inténtalo de nuevo.';
  }
  const { errors, message } = error.response.data ?? {};
  const first = errors && Object.values(errors)[0]?.[0];
  return first || (error.response.status < 500 && message) || fallback;
}
