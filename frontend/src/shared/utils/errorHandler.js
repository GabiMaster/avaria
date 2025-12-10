export const handleApiError = (error) => {
  if (error.response) {
    // Error de respuesta del servidor
    return error.response.data?.message || error.response.data?.error || 'Error del servidor';
  } else if (error.request) {
    // No se recibió respuesta
    return 'No se pudo conectar con el servidor';
  } else {
    // Error en la configuración de la petición
    return error.message || 'Error desconocido';
  }
};
