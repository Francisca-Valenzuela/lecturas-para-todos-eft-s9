import { fireEvent, render, screen } from '@testing-library/react'
import Estado from '../components/Estado'
import LibroCard from '../components/LibroCard'
import UsuarioCard from '../components/UsuarioCard'

const usuario = {
  id: 1,
  nombre: 'Camila Rojas',
  email: 'camila@correo.cl',
  prestamos: [
    {
      id: 1,
      fechaPrestamo: '2026-11-20',
      fechaDevolucion: '2026-12-04',
      devuelto: false,
      libro: { titulo: 'Dune', autor: 'Frank Herbert', isbn: '978-0-00-000014-1' },
    },
    {
      id: 2,
      fechaPrestamo: '2026-10-02',
      fechaDevolucion: '2026-10-16',
      devuelto: true,
      libro: { titulo: 'El hobbit', autor: 'Tolkien', isbn: '978-0-00-000019-6' },
    },
  ],
}

describe('UsuarioCard', () => {
  it('muestra usuario, libros, ISBN, estado y fechas', () => {
    render(<UsuarioCard usuario={usuario} />)
    expect(screen.getByRole('heading', { name: 'Camila Rojas' })).toBeInTheDocument()
    expect(screen.getByText('1 préstamo activo')).toBeInTheDocument()
    expect(screen.getByText('Dune')).toBeInTheDocument()
    expect(screen.getByText(/978-0-00-000014-1/)).toBeInTheDocument()
    expect(screen.getByText('Prestado')).toBeInTheDocument()
    expect(screen.getByText('Devuelto')).toBeInTheDocument()
    expect(screen.getAllByText('Devolución:')).toHaveLength(2)
  })

  it('indica cuando no tiene préstamos', () => {
    render(<UsuarioCard usuario={{ ...usuario, prestamos: [] }} />)
    expect(screen.getByText('Sin préstamos registrados.')).toBeInTheDocument()
    expect(screen.getByText('0 préstamos activos')).toBeInTheDocument()
  })
})

describe('LibroCard', () => {
  const libro = {
    id: 1,
    titulo: 'Dune',
    autor: 'Frank Herbert',
    isbn: '978-0-00-000014-1',
    copiasPrestadas: 1,
    copiasDisponibles: 2,
    prestatarios: [{ nombre: 'Matías Fuentes', fechaPrestamo: '2026-12-01', fechaDevolucion: '2026-12-15' }],
  }

  it('muestra detalles, copias y prestatarios', () => {
    render(<LibroCard libro={libro} />)
    expect(screen.getByText('2 disponibles')).toBeInTheDocument()
    expect(screen.getByText('1 prestada')).toBeInTheDocument()
    expect(screen.getByText(/Matías Fuentes/)).toBeInTheDocument()
    expect(screen.getByText(/ISBN 978-0-00-000014-1/)).toBeInTheDocument()
  })

  it('usa singular/plural y mensaje cuando nadie lo tiene', () => {
    render(<LibroCard libro={{ ...libro, copiasPrestadas: 0, copiasDisponibles: 1, prestatarios: [] }} />)
    expect(screen.getByText('1 disponible')).toBeInTheDocument()
    expect(screen.getByText('0 prestadas')).toBeInTheDocument()
    expect(screen.getByText('Todas las copias están en biblioteca.')).toBeInTheDocument()
  })
})

describe('Estado', () => {
  it('muestra la carga', () => {
    render(<Estado loading />)
    expect(screen.getByRole('status')).toHaveTextContent('Cargando')
  })

  it('muestra el error y permite reintentar', () => {
    const onRetry = jest.fn()
    render(<Estado error="falló" onRetry={onRetry} />)
    expect(screen.getByRole('alert')).toHaveTextContent('falló')
    fireEvent.click(screen.getByRole('button', { name: 'Reintentar' }))
    expect(onRetry).toHaveBeenCalled()
  })

  it('muestra el mensaje de vacío', () => {
    render(<Estado vacio mensajeVacio="Nada por aquí" />)
    expect(screen.getByText('Nada por aquí')).toBeInTheDocument()
  })

  it('no muestra nada si todo está bien', () => {
    const { container } = render(<Estado />)
    expect(container).toBeEmptyDOMElement()
  })
})