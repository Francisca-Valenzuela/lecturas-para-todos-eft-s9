import { GENEROS, getLibros, getUsuarios } from '../mocks/db'

describe('getUsuarios', () => {
  it('une cada préstamo con título, autor e ISBN del libro', () => {
    const camila = getUsuarios().find((u) => u.nombre === 'Camila Rojas')
    expect(camila.prestamos.length).toBeGreaterThan(0)
    expect(camila.prestamos[0].libro).toEqual(
      expect.objectContaining({ titulo: expect.any(String), autor: expect.any(String), isbn: expect.any(String) }),
    )
  })
})

describe('getLibros', () => {
  it('muestra como máximo 10 libros por género', () => {
    expect(getLibros('Novela')).toHaveLength(10)
    expect(getLibros('Novela', 50)).toHaveLength(10)
  })

  it('respeta un límite menor', () => {
    expect(getLibros('Novela', 3)).toHaveLength(3)
  })

  it('calcula copias prestadas, disponibles y prestatarios actuales', () => {
    const [cien] = getLibros('Novela')
    expect(cien.titulo).toBe('Cien años de soledad')
    expect(cien.copiasPrestadas).toBe(3)
    expect(cien.copiasDisponibles).toBe(0)
    expect(cien.prestatarios.map((p) => p.nombre)).toEqual(['Camila Rojas', 'Matías Fuentes', 'Valentina Soto'])
  })

  it('no cuenta como prestadas las copias ya devueltas', () => {
    const hobbit = getLibros('Fantasía').find((l) => l.titulo === 'El hobbit')
    expect(hobbit.copiasPrestadas).toBe(1)
    expect(hobbit.copiasDisponibles).toBe(2)
  })

  it('devuelve lista vacía para un género inexistente', () => {
    expect(getLibros('Cocina')).toEqual([])
  })

  it('todos los géneros tienen libros', () => {
    GENEROS.forEach((g) => expect(getLibros(g).length).toBeGreaterThan(0))
  })
})