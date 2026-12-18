import { rest, graphql } from 'msw';
import {
  GENEROS,
  LIMITE_POR_GENERO,
  libros,
  usuarios,
  prestamos,
  conCopias,
  prestamosActivosDe,
  buscarLibro,
  buscarUsuario,
} from './data';

// Aplica el máximo de 10 libros por cada género.
const limitarPorGenero = (lista) => {
  const contador = {};
  return lista.filter((libro) => {
    contador[libro.genero] = (contador[libro.genero] || 0) + 1;
    return contador[libro.genero] <= LIMITE_POR_GENERO;
  });
};

export const handlers = [
  // ---------- API REST mock ----------
  // Géneros literarios disponibles
  rest.get('/api/generos', (req, res, ctx) => {
    const generos = GENEROS.map((nombre) => ({
      nombre,
      total: libros.filter((libro) => libro.genero === nombre).length,
    }));
    return res(ctx.status(200), ctx.json(generos));
  }),

  // Libros (opcionalmente filtrados por género), máximo 10 por género
  rest.get('/api/libros', (req, res, ctx) => {
    const genero = req.url.searchParams.get('genero');
    const delGenero = genero ? libros.filter((libro) => libro.genero === genero) : libros;
    const visibles = limitarPorGenero(delGenero).map(conCopias);
    return res(
      ctx.status(200),
      ctx.json({
        genero: genero || null,
        total: delGenero.length,
        mostrados: visibles.length,
        libros: visibles,
      })
    );
  }),

  // ---------- API GraphQL mock ----------
  // Usuarios con los libros que han solicitado en préstamo
  graphql.query('ObtenerUsuarios', (req, res, ctx) => {
    const data = usuarios.map((usuario) => ({
      ...usuario,
      prestamos: prestamos
        .filter((prestamo) => prestamo.usuarioId === usuario.id)
        .map((prestamo) => ({ ...prestamo, libro: buscarLibro(prestamo.libroId) })),
    }));
    return res(ctx.data({ usuarios: data }));
  }),

  // Usuarios que tienen actualmente copias prestadas de un libro
  graphql.query('ObtenerPrestatariosLibro', (req, res, ctx) => {
    const libro = buscarLibro(req.variables.id);
    if (!libro) {
      return res(ctx.data({ libro: null }));
    }
    const activos = prestamosActivosDe(libro.id).map((prestamo) => ({
      ...prestamo,
      usuario: buscarUsuario(prestamo.usuarioId),
    }));
    return res(ctx.data({ libro: { ...libro, prestamos: activos } }));
  }),
];