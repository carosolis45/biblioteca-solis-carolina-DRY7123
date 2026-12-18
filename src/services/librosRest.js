// Cliente de la API REST (mock): géneros y listado de libros.

const pedirJson = async (url, mensajeError) => {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(mensajeError);
  }
  return response.json();
};

export const obtenerGeneros = () => pedirJson('/api/generos', 'No se pudieron obtener los géneros');

export const obtenerLibros = (genero) => {
  const consulta = genero ? `?genero=${encodeURIComponent(genero)}` : '';
  return pedirJson(`/api/libros${consulta}`, 'No se pudo obtener el listado de libros');
};