import { MockedProvider } from '@apollo/client/testing/react'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { LIBROS } from '../graphql'
import { getLibros, getUsuarios, GENEROS } from '../mocks/db'
import { makeStore } from '../store'

// Respuesta GraphQL con la misma forma que entrega el backend mock.
const mockLibros = (genero, libros = getLibros(genero)) => ({
  request: { query: LIBROS, variables: { genero } },
  result: {
    data: {
      libros: libros.map((l) => ({
        __typename: 'Libro',
        ...l,
        prestatarios: l.prestatarios.map((p) => ({ __typename: 'Prestatario', ...p })),
      })),
    },
  },
})

const fetchOk = (url) =>
  Promise.resolve({
    ok: true,
    json: async () => (url === '/api/generos' ? GENEROS : getUsuarios()),
  })

function renderApp(ruta, mocks = []) {
  return render(
    <Provider store={makeStore()}>
      <MockedProvider mocks={mocks}>
        <MemoryRouter initialEntries={[ruta]}>
          <App />
        </MemoryRouter>
      </MockedProvider>
    </Provider>,
  )
}

beforeEach(() => {
  global.fetch = jest.fn(fetchOk)
})

describe('página principal (REST)', () => {
  it('entra directo, sin login, y lista usuarios con sus libros', async () => {
    renderApp('/')
    expect(screen.getByRole('status')).toBeInTheDocument()
    expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Usuarios y libros prestados' })).toBeInTheDocument()
    expect(screen.getAllByText('Dune').length).toBeGreaterThan(0)
  })

  it('muestra error y reintenta', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: false, status: 500 }).mockImplementation(fetchOk)
    renderApp('/')
    fireEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))
    expect(await screen.findByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument()
  })

  it('muestra mensaje si no hay usuarios', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] })
    renderApp('/')
    expect(await screen.findByText('Aún no hay usuarios registrados.')).toBeInTheDocument()
  })
})

describe('navegación (React Router)', () => {
  it('navega a Libros desde el menú', async () => {
    renderApp('/', [mockLibros('Novela')])
    fireEvent.click(screen.getByRole('link', { name: /Libros/ }))
    expect(await screen.findByRole('heading', { name: 'Libros por género' })).toBeInTheDocument()
  })

  it('muestra 404 en rutas desconocidas', () => {
    renderApp('/no-existe')
    expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
  })
})

describe('página de libros (GraphQL + Redux)', () => {
  it('lista máximo 10 libros del primer género con sus copias', async () => {
    renderApp('/libros', [mockLibros('Novela')])
    expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument()
    expect(screen.getAllByRole('article')).toHaveLength(10)
    expect(screen.getByText('10 libros en Novela')).toBeInTheDocument()
    expect(screen.getByText('0 disponibles')).toBeInTheDocument()
    expect(screen.getByText('3 prestadas')).toBeInTheDocument()
    expect(screen.getByText(/Camila Rojas/)).toBeInTheDocument()
  })

  it('filtra por género al cambiar el selector', async () => {
    renderApp('/libros', [mockLibros('Novela'), mockLibros('Fantasía')])
    await screen.findByText('Cien años de soledad')
    fireEvent.change(screen.getByLabelText('Género literario'), { target: { value: 'Fantasía' } })
    expect(await screen.findByText('El hobbit')).toBeInTheDocument()
    expect(screen.queryByText('Cien años de soledad')).not.toBeInTheDocument()
    expect(screen.getByText('5 libros en Fantasía')).toBeInTheDocument()
  })

  it('avisa cuando el género no tiene libros', async () => {
    renderApp('/libros', [mockLibros('Novela', [])])
    expect(await screen.findByText('No hay libros en este género.')).toBeInTheDocument()
  })

  it('muestra error de GraphQL y de géneros', async () => {
    renderApp('/libros', [{ request: { query: LIBROS, variables: { genero: 'Novela' } }, error: new Error('GraphQL caído') }])
    expect(await screen.findByRole('alert')).toHaveTextContent('GraphQL caído')
  })

  it('reintenta la carga de géneros si falla la API REST', async () => {
    global.fetch = jest.fn().mockResolvedValueOnce({ ok: false, status: 500 }).mockImplementation(fetchOk)
    renderApp('/libros', [mockLibros('Novela')])
    fireEvent.click(await screen.findByRole('button', { name: 'Reintentar' }))
    await waitFor(() => expect(screen.getByText('Cien años de soledad')).toBeInTheDocument())
  })
})