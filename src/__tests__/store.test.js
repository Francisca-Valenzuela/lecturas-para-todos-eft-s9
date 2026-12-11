import { makeStore } from '../store'
import catalogo, { fetchGeneros, setGenero } from '../store/catalogoSlice'
import { fetchUsuarios } from '../store/usuariosSlice'

const respuesta = (data) => jest.fn().mockResolvedValue({ ok: true, json: async () => data })
const falla = () => jest.fn().mockResolvedValue({ ok: false, status: 500 })

describe('usuariosSlice', () => {
  it('guarda los usuarios al cargar bien', async () => {
    global.fetch = respuesta([{ id: 1 }])
    const store = makeStore()
    const p = store.dispatch(fetchUsuarios())
    expect(store.getState().usuarios.status).toBe('loading')
    await p
    expect(store.getState().usuarios).toMatchObject({ status: 'ok', items: [{ id: 1 }], error: null })
  })

  it('guarda el error si la API falla', async () => {
    global.fetch = falla()
    const store = makeStore()
    await store.dispatch(fetchUsuarios())
    expect(store.getState().usuarios.status).toBe('error')
    expect(store.getState().usuarios.error).toMatch('500')
  })
})

describe('catalogoSlice', () => {
  it('selecciona el primer género al cargar', async () => {
    global.fetch = respuesta(['Novela', 'Fantasía'])
    const store = makeStore()
    await store.dispatch(fetchGeneros())
    expect(store.getState().catalogo).toMatchObject({ generos: ['Novela', 'Fantasía'], genero: 'Novela' })
  })

  it('no pisa el género ya elegido', async () => {
    global.fetch = respuesta(['Novela', 'Fantasía'])
    const store = makeStore()
    store.dispatch(setGenero('Fantasía'))
    await store.dispatch(fetchGeneros())
    expect(store.getState().catalogo.genero).toBe('Fantasía')
  })

  it('deja el género vacío si no hay géneros', async () => {
    global.fetch = respuesta([])
    const store = makeStore()
    await store.dispatch(fetchGeneros())
    expect(store.getState().catalogo.genero).toBe('')
  })

  it('guarda el error si la API falla', async () => {
    global.fetch = falla()
    const store = makeStore()
    await store.dispatch(fetchGeneros())
    expect(store.getState().catalogo.status).toBe('error')
  })

  it('el reducer parte con estado inicial', () => {
    expect(catalogo(undefined, { type: 'x' }).status).toBe('idle')
  })
})