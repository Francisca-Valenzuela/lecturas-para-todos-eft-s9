import { http, HttpResponse } from 'msw'
import { graphql } from 'msw/graphql'
import { GENEROS, getLibros, getUsuarios } from './db'

// Apollo pide __typename; el prestatario no lleva id, así que no se normaliza en la caché.
const conTipos = (libros) =>
  libros.map((l) => ({
    __typename: 'Libro',
    ...l,
    prestatarios: l.prestatarios.map((p) => ({ __typename: 'Prestatario', ...p })),
  }))

// MSW 3: las operaciones GraphQL se declaran sobre un endpoint con graphql.link()
const api = graphql.link('*/graphql')

export const handlers = [
  http.get('*/api/usuarios', () => HttpResponse.json(getUsuarios())),
  http.get('*/api/generos', () => HttpResponse.json(GENEROS)),
  api.query('Libros', ({ variables }) =>
    HttpResponse.json({ data: { libros: conTipos(getLibros(variables.genero, variables.limite)) } }),
  ),
]