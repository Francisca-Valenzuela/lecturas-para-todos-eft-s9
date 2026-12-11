// Datos ficticios (incluidos los ISBN) que hacen de "base de datos" del backend mock.
export const GENEROS = ['Novela', 'Ciencia ficción', 'Fantasía', 'Misterio', 'Historia']

const LIBROS = [
  [1, 'Cien años de soledad', 'Gabriel García Márquez', '978-0-00-000001-1', 'Novela', 3],
  [2, 'La casa de los espíritus', 'Isabel Allende', '978-0-00-000002-8', 'Novela', 2],
  [3, 'Pedro Páramo', 'Juan Rulfo', '978-0-00-000003-5', 'Novela', 2],
  [4, 'Rayuela', 'Julio Cortázar', '978-0-00-000004-2', 'Novela', 1],
  [5, 'La ciudad y los perros', 'Mario Vargas Llosa', '978-0-00-000005-9', 'Novela', 2],
  [6, 'Ficciones', 'Jorge Luis Borges', '978-0-00-000006-6', 'Novela', 2],
  [7, 'El túnel', 'Ernesto Sabato', '978-0-00-000007-3', 'Novela', 1],
  [8, 'Aura', 'Carlos Fuentes', '978-0-00-000008-0', 'Novela', 2],
  [9, 'Los detectives salvajes', 'Roberto Bolaño', '978-0-00-000009-7', 'Novela', 2],
  [10, 'Hijo de ladrón', 'Manuel Rojas', '978-0-00-000010-3', 'Novela', 1],
  [11, 'Veinte poemas y un cuento', 'Pablo Neruda', '978-0-00-000011-0', 'Novela', 1],
  [12, 'Martín Rivas', 'Alberto Blest Gana', '978-0-00-000012-7', 'Novela', 2],
  [13, 'Fundación', 'Isaac Asimov', '978-0-00-000013-4', 'Ciencia ficción', 3],
  [14, 'Dune', 'Frank Herbert', '978-0-00-000014-1', 'Ciencia ficción', 2],
  [15, 'Neuromante', 'William Gibson', '978-0-00-000015-8', 'Ciencia ficción', 1],
  [16, 'Solaris', 'Stanisław Lem', '978-0-00-000016-5', 'Ciencia ficción', 2],
  [17, 'Fahrenheit 451', 'Ray Bradbury', '978-0-00-000017-2', 'Ciencia ficción', 2],
  [18, 'La mano izquierda de la oscuridad', 'Ursula K. Le Guin', '978-0-00-000018-9', 'Ciencia ficción', 1],
  [19, 'El hobbit', 'J. R. R. Tolkien', '978-0-00-000019-6', 'Fantasía', 3],
  [20, 'Un mago de Terramar', 'Ursula K. Le Guin', '978-0-00-000020-2', 'Fantasía', 2],
  [21, 'El nombre del viento', 'Patrick Rothfuss', '978-0-00-000021-9', 'Fantasía', 2],
  [22, 'Mistborn: El imperio final', 'Brandon Sanderson', '978-0-00-000022-6', 'Fantasía', 1],
  [23, 'Las nieblas de Avalón', 'Marion Zimmer Bradley', '978-0-00-000023-3', 'Fantasía', 2],
  [24, 'El nombre de la rosa', 'Umberto Eco', '978-0-00-000024-0', 'Misterio', 2],
  [25, 'Los crímenes de la calle Morgue', 'Edgar Allan Poe', '978-0-00-000025-7', 'Misterio', 1],
  [26, 'Asesinato en el Orient Express', 'Agatha Christie', '978-0-00-000026-4', 'Misterio', 3],
  [27, 'El sabueso de los Baskerville', 'Arthur Conan Doyle', '978-0-00-000027-1', 'Misterio', 2],
  [28, 'Sapiens', 'Yuval Noah Harari', '978-0-00-000028-8', 'Historia', 3],
  [29, 'Armas, gérmenes y acero', 'Jared Diamond', '978-0-00-000029-5', 'Historia', 2],
  [30, 'Historia de Chile', 'Francisco Antonio Encina', '978-0-00-000030-1', 'Historia', 1],
  [31, 'SPQR', 'Mary Beard', '978-0-00-000031-8', 'Historia', 2],
].map(([id, titulo, autor, isbn, genero, copias]) => ({ id, titulo, autor, isbn, genero, copias }))

const USUARIOS = [
  [1, 'Camila Rojas', 'camila.rojas@correo.cl'],
  [2, 'Matías Fuentes', 'matias.fuentes@correo.cl'],
  [3, 'Valentina Soto', 'valentina.soto@correo.cl'],
  [4, 'Joaquín Pérez', 'joaquin.perez@correo.cl'],
  [5, 'Fernanda Muñoz', 'fernanda.munoz@correo.cl'],
  [6, 'Sebastián Díaz', 'sebastian.diaz@correo.cl'],
].map(([id, nombre, email]) => ({ id, nombre, email }))

// [id, usuarioId, libroId, fechaPrestamo, fechaDevolucion, devuelto]
const PRESTAMOS = [
  [1, 1, 1, '2026-11-20', '2026-12-04', false],
  [2, 1, 13, '2026-11-25', '2026-12-09', false],
  [3, 1, 19, '2026-10-02', '2026-10-16', true],
  [4, 2, 1, '2026-11-22', '2026-12-06', false],
  [5, 2, 14, '2026-12-01', '2026-12-15', false],
  [6, 3, 1, '2026-12-02', '2026-12-16', false],
  [7, 3, 26, '2026-11-28', '2026-12-12', false],
  [8, 4, 2, '2026-11-30', '2026-12-14', false],
  [9, 4, 28, '2026-12-03', '2026-12-17', false],
  [10, 4, 19, '2026-12-05', '2026-12-19', false],
  [11, 5, 13, '2026-12-04', '2026-12-18', false],
  [12, 5, 24, '2026-09-10', '2026-09-24', true],
  [13, 6, 21, '2026-12-06', '2026-12-20', false],
  [14, 6, 13, '2026-12-07', '2026-12-21', false],
].map(([id, usuarioId, libroId, fechaPrestamo, fechaDevolucion, devuelto]) => ({
  id, usuarioId, libroId, fechaPrestamo, fechaDevolucion, devuelto,
}))

const MAX_POR_GENERO = 10

/** REST: usuarios con los libros que han pedido en préstamo. */
export const getUsuarios = () =>
  USUARIOS.map((u) => ({
    ...u,
    prestamos: PRESTAMOS.filter((p) => p.usuarioId === u.id).map(
      ({ id, fechaPrestamo, fechaDevolucion, devuelto, libroId }) => {
        const { titulo, autor, isbn } = LIBROS.find((l) => l.id === libroId)
        return { id, fechaPrestamo, fechaDevolucion, devuelto, libro: { titulo, autor, isbn } }
      },
    ),
  }))

/** GraphQL: libros de un género (máx. 10) con copias y prestatarios actuales. */
export const getLibros = (genero, limite = MAX_POR_GENERO) =>
  LIBROS.filter((l) => l.genero === genero)
    .slice(0, Math.min(limite, MAX_POR_GENERO))
    .map(({ copias, ...libro }) => {
      const activos = PRESTAMOS.filter((p) => p.libroId === libro.id && !p.devuelto)
      return {
        ...libro,
        copiasPrestadas: activos.length,
        copiasDisponibles: copias - activos.length,
        prestatarios: activos.map((p) => ({
          nombre: USUARIOS.find((u) => u.id === p.usuarioId).nombre,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
        })),
      }
    })