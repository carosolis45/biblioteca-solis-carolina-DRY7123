import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { obtenerGeneros, obtenerLibros } from '../services/librosRest';

export const cargarLibros = createAsyncThunk('libros/cargar', async (genero) => {
  const [generos, resultado] = await Promise.all([obtenerGeneros(), obtenerLibros(genero)]);
  return { generos, resultado };
});

export const estadoInicial = {
  genero: '',
  generos: [],
  resultado: null,
  estado: 'inactivo', // 'inactivo' | 'cargando' | 'listo' | 'error'
};

const librosSlice = createSlice({
  name: 'libros',
  initialState: estadoInicial,
  reducers: {
    seleccionarGenero(state, action) {
      state.genero = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(cargarLibros.pending, (state) => {
        state.estado = 'cargando';
        state.resultado = null;
      })
      .addCase(cargarLibros.fulfilled, (state, action) => {
        if (action.meta.arg !== state.genero) {
          return;
        }
        state.estado = 'listo';
        state.generos = action.payload.generos;
        state.resultado = action.payload.resultado;
      })
      .addCase(cargarLibros.rejected, (state, action) => {
        if (action.meta.arg !== state.genero) {
          return;
        }
        state.estado = 'error';
      });
  },
});

export const { seleccionarGenero } = librosSlice.actions;
export default librosSlice.reducer;