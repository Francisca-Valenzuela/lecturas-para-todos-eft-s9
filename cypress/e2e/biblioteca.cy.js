const generos = { Novela: 12, 'Ciencia ficción': 6, Fantasía: 5, Misterio: 4, Historia: 4 }

describe('Lecturas para Todos', () => {
  describe('Usuarios y libros prestados (REST)', () => {
    beforeEach(() => cy.visit('/'))

    it('entra directo a la página principal, sin login', () => {
      cy.contains('h1', 'Usuarios y libros prestados')
      cy.get('input[type="password"]').should('not.exist')
    })

    it('lista los usuarios con sus libros, ISBN, estado y fechas', () => {
      cy.contains('article', 'Camila Rojas').within(() => {
        cy.contains('camila.rojas@correo.cl')
        cy.contains('2 préstamos activos')
        cy.contains('Cien años de soledad')
        cy.contains('Gabriel García Márquez')
        cy.contains('ISBN 978-0-00-000001-1')
        cy.contains('Prestado')
        cy.contains('Devuelto')
        cy.contains('Préstamo:')
        cy.contains('Devolución:')
      })
      cy.get('article').should('have.length', 6)
    })
  })

  describe('Navegación (React Router)', () => {
    it('va a Libros y vuelve a Préstamos desde el menú', () => {
      cy.visit('/')
      cy.get('nav').contains('Libros').click()
      cy.location('pathname').should('eq', '/libros')
      cy.contains('h1', 'Libros por género')
      cy.get('nav').contains('Préstamos').click()
      cy.location('pathname').should('eq', '/')
    })

    it('permite entrar directo a /libros', () => {
      cy.visit('/libros')
      cy.contains('h1', 'Libros por género')
    })

    it('muestra 404 y permite volver', () => {
      cy.visit('/ruta-inexistente')
      cy.contains('h1', 'Página no encontrada')
      cy.contains('a', 'Volver al inicio').click()
      cy.contains('h1', 'Usuarios y libros prestados')
    })
  })

  describe('Libros por género (GraphQL)', () => {
    beforeEach(() => cy.visit('/libros'))

    it('muestra Novela con un máximo de 10 libros aunque existen 12', () => {
      cy.get('#genero').should('have.value', 'Novela')
      cy.get('article').should('have.length', 10)
      cy.contains('10 libros en Novela')
    })

    it('muestra copias prestadas, disponibles y quién las tiene', () => {
      cy.contains('article', 'Cien años de soledad').within(() => {
        cy.contains('Gabriel García Márquez')
        cy.contains('ISBN 978-0-00-000001-1')
        cy.contains('0 disponibles')
        cy.contains('3 prestadas')
        cy.contains('Camila Rojas')
        cy.contains('Matías Fuentes')
        cy.contains('Valentina Soto')
      })
    })

    it('indica cuando todas las copias están en la biblioteca', () => {
      cy.contains('article', 'Rayuela').contains('Todas las copias están en biblioteca.')
    })

    it('filtra por género y nunca supera 10 libros', () => {
      Object.entries(generos).forEach(([genero, total]) => {
        const esperado = Math.min(total, 10)
        cy.get('#genero').select(genero)
        cy.contains(`${esperado} libros en ${genero}`)
        cy.get('article').should('have.length', esperado)
      })
    })

    it('cuenta solo préstamos vigentes (ignora los devueltos)', () => {
      cy.get('#genero').select('Fantasía')
      cy.contains('article', 'El hobbit').within(() => {
        cy.contains('2 disponibles')
        cy.contains('1 prestada')
        cy.contains('Joaquín Pérez')
      })
    })
  })

  describe('Diseño responsivo', () => {
    it('se ve completo en pantalla de celular', () => {
      cy.viewport('iphone-x')
      cy.visit('/')
      cy.get('nav').contains('Libros').should('be.visible')
      cy.get('article').first().should('be.visible')
      cy.document().then((doc) => {
        expect(doc.documentElement.scrollWidth).to.be.at.most(doc.documentElement.clientWidth)
      })
    })
  })
})