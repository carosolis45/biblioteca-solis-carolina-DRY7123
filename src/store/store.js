import { configureStore } from '@reduxjs/toolkit';
import librosReducer from './librosSlice';
import usuariosReducer from './usuariosSlice';

export const crearStore = () =>
  configureStore({ reducer: { libros: librosReducer, usuarios: usuariosReducer } });

export const store = crearStore();