import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { obtenerUsuarios } from '../services/graphql';

export const cargarUsuarios = createAsyncThunk('usuarios/cargar', async () => obtenerUsuarios());

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { lista: null, estado: 'inactivo' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(cargarUsuarios.pending, (state) => {
        state.estado = 'cargando';
        state.lista = null;
      })
      .addCase(cargarUsuarios.fulfilled, (state, action) => {
        state.estado = 'listo';
        state.lista = action.payload;
      })
      .addCase(cargarUsuarios.rejected, (state) => {
        state.estado = 'error';
      });
  },
});

export default usuariosSlice.reducer;