import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getJSON } from '../utils/api'

export const fetchUsuarios = createAsyncThunk('usuarios/fetch', () => getJSON('/api/usuarios'))

const usuariosSlice = createSlice({
  name: 'usuarios',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (b) =>
    b
      .addCase(fetchUsuarios.pending, (s) => {
        s.status = 'loading'
        s.error = null
      })
      .addCase(fetchUsuarios.fulfilled, (s, { payload }) => {
        s.status = 'ok'
        s.items = payload
      })
      .addCase(fetchUsuarios.rejected, (s, { error }) => {
        s.status = 'error'
        s.error = error.message
      }),
})

export default usuariosSlice.reducer