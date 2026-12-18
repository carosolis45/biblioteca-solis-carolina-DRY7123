// Cliente de la API GraphQL (mock): usuarios con préstamos y prestatarios de un libro.

export const GRAPHQL_ENDPOINT = '/graphql';

export const QUERY_USUARIOS = `
  query ObtenerUsuarios {
    usuarios {
      id
      nombre
      email
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        estado
        libro {
          id
          titulo
          autor
          isbn
        }
      }
    }
  }
`;

export const QUERY_PRESTATARIOS = `
  query ObtenerPrestatariosLibro($id: ID!) {
    libro(id: $id) {
      id
      titulo
      prestamos {
        id
        fechaPrestamo
        fechaDevolucion
        usuario {
          id
          nombre
        }
      }
    }
  }
`;

export const ejecutarConsulta = async (query, variables = {}) => {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error('Error de red al consultar GraphQL');
  }

  const { data, errors } = await response.json();
  if (errors && errors.length > 0) {
    throw new Error(errors[0].message);
  }
  return data;
};

export const obtenerUsuarios = async () => {
  const data = await ejecutarConsulta(QUERY_USUARIOS);
  return data.usuarios;
};

export const obtenerPrestatariosLibro = async (id) => {
  const data = await ejecutarConsulta(QUERY_PRESTATARIOS, { id });
  return data.libro;
};