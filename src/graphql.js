import { ApolloClient, HttpLink, InMemoryCache, gql } from '@apollo/client'

export const client = new ApolloClient({
  link: new HttpLink({ uri: '/graphql' }),
  cache: new InMemoryCache(),
})

export const LIBROS = gql`
  query Libros($genero: String!, $limite: Int = 10) {
    libros(genero: $genero, limite: $limite) {
      id
      titulo
      autor
      isbn
      genero
      copiasPrestadas
      copiasDisponibles
      prestatarios {
        nombre
        fechaPrestamo
        fechaDevolucion
      }
    }
  }
`