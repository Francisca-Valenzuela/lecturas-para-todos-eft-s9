import { getJSON } from '../utils/api'
import { formatFecha } from '../utils/format'

describe('formatFecha', () => {
  it('formatea AAAA-MM-DD sin correr el día por zona horaria', () => {
    expect(formatFecha('2026-12-04')).toMatch(/4/)
    expect(formatFecha('2026-12-04')).toMatch(/2026/)
  })
})

describe('getJSON', () => {
  afterEach(() => jest.restoreAllMocks())

  it('devuelve el JSON cuando la respuesta es ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [1, 2] })
    await expect(getJSON('/api/x')).resolves.toEqual([1, 2])
  })

  it('lanza un error cuando la respuesta no es ok', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: false, status: 500 })
    await expect(getJSON('/api/x')).rejects.toThrow('Error 500')
  })
})