import { rest, graphql } from 'msw';
import { server } from '../mocks/server';
import { crearStore } from '../store/store';
import librosReducer, { cargarLibros, seleccionarGenero, estadoInicial } from '../store/librosSlice';
import usuariosReducer, { cargarUsuarios } from '../store/usuariosSlice';

describe('store de Redux', () => {
  test('inicia con el estado por defecto', () => {
    const store = crearStore();
    expect(store.getState().libros).toEqual({
      genero: '',
      generos: [],
      resultado: null,
      estado: 'inactivo',
    });
    expect(store.getState().usuarios).toEqual({ lista: null, estado: 'inactivo' });
  });
});

describe('librosSlice', () => {
  test('seleccionarGenero guarda el género elegido', () => {
    const store = crearStore();
    store.dispatch(seleccionarGenero('Fantasía'));
    expect(store.getState().libros.genero).toBe('Fantasía');
  });

  test('cargarLibros guarda géneros y libros desde la API REST', async () => {
    const store = crearStore();
    const promesa = store.dispatch(cargarLibros(''));
    expect(store.getState().libros.estado).toBe('cargando');

    await promesa;
    const { estado, generos, resultado } = store.getState().libros;
    expect(estado).toBe('listo');
    expect(generos.length).toBeGreaterThan(0);
    expect(resultado.libros.length).toBeGreaterThan(0);
  });

  test('cargarLibros marca error cuando la API REST falla', async () => {
    server.use(rest.get('/api/libros', (req, res, ctx) => res(ctx.status(500))));
    const store = crearStore();
    await store.dispatch(cargarLibros(''));
    expect(store.getState().libros.estado).toBe('error');
  });

  test('ignora respuestas de un género que ya no está seleccionado', () => {
    const estado = { ...estadoInicial, genero: 'Novela', estado: 'cargando' };

    const exitosa = librosReducer(estado, {
      type: cargarLibros.fulfilled.type,
      meta: { arg: 'Poesía' },
      payload: { generos: [], resultado: { libros: [] } },
    });
    expect(exitosa.estado).toBe('cargando');

    const fallida = librosReducer(estado, {
      type: cargarLibros.rejected.type,
      meta: { arg: 'Poesía' },
    });
    expect(fallida.estado).toBe('cargando');
  });
});

describe('usuariosSlice', () => {
  test('cargarUsuarios guarda los usuarios desde GraphQL', async () => {
    const store = crearStore();
    const promesa = store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('cargando');

    await promesa;
    expect(store.getState().usuarios.estado).toBe('listo');
    expect(store.getState().usuarios.lista.length).toBeGreaterThan(0);
  });

  test('cargarUsuarios marca error cuando GraphQL falla', async () => {
    server.use(
      graphql.query('ObtenerUsuarios', (req, res, ctx) => res(ctx.errors([{ message: 'Fallo' }])))
    );
    const store = crearStore();
    await store.dispatch(cargarUsuarios());
    expect(store.getState().usuarios.estado).toBe('error');
  });

  test('el reducer devuelve el estado inicial ante acciones desconocidas', () => {
    expect(usuariosReducer(undefined, { type: 'otra' })).toEqual({
      lista: null,
      estado: 'inactivo',
    });
  });
});