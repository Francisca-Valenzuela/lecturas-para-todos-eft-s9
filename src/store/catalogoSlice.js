import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { getJSON } from '../utils/api'

export const fetchGeneros = createAsyncThunk('catalogo/generos', () => getJSON('/api/generos'))

const catalogoSlice = createSlice({
  name: 'catalogo',
  initialState: { generos: [], genero: '', status: 'idle', error: null },
  reducers: {
    setGenero: (s, { payload }) => {
      s.genero = payload
    },
  },
  extraReducers: (b) =>
    b
      .addCase(fetchGeneros.pending, (s) => {
        s.status = 'loading'
        s.error = null
      })
      .addCase(fetchGeneros.fulfilled, (s, { payload }) => {
        s.status = 'ok'
        s.generos = payload
        if (!s.genero) s.genero = payload[0] ?? ''
      })
      .addCase(fetchGeneros.rejected, (s, { error }) => {
        s.status = 'error'
        s.error = error.message
      }),
})

export const { setGenero } = catalogoSlice.actions
export default catalogoSlice.reducer