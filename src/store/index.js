import { configureStore } from '@reduxjs/toolkit'
import catalogo from './catalogoSlice'
import usuarios from './usuariosSlice'

export const makeStore = () => configureStore({ reducer: { usuarios, catalogo } })
export const store = makeStore()