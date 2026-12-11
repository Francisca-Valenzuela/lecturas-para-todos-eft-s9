import { useQuery } from '@apollo/client/react'
import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Estado from '../components/Estado'
import LibroCard from '../components/LibroCard'
import { LIBROS } from '../graphql'
import { fetchGeneros, setGenero } from '../store/catalogoSlice'

export default function LibrosPage() {
  const dispatch = useDispatch()
  const { generos, genero, status, error: errorGeneros } = useSelector((s) => s.catalogo)
  const { data, loading, error, refetch } = useQuery(LIBROS, { variables: { genero }, skip: !genero })

  useEffect(() => {
    if (status === 'idle') dispatch(fetchGeneros())
  }, [status, dispatch])

  const libros = data?.libros ?? []

  return (
    <section aria-labelledby="titulo-libros">
      <h1 id="titulo-libros" className="font-display text-3xl font-bold text-brand-900">
        Libros por género
      </h1>
      <p className="mb-6 mt-1 text-stone-700">Hasta 10 libros por género, con sus copias y quién las tiene.</p>

      <label htmlFor="genero" className="block text-sm font-medium text-stone-800">
        Género literario
      </label>
      <select
        id="genero"
        value={genero}
        onChange={(e) => dispatch(setGenero(e.target.value))}
        className="mb-6 mt-1 min-h-11 w-full rounded-lg border border-stone-400 bg-white px-3 sm:w-64"
      >
        {generos.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <Estado
        loading={status === 'loading' || loading}
        error={errorGeneros || error?.message}
        vacio={!!genero && !loading && !error && libros.length === 0}
        mensajeVacio="No hay libros en este género."
        onRetry={errorGeneros ? () => dispatch(fetchGeneros()) : refetch}
      />
      <p aria-live="polite" className="mb-3 text-sm text-stone-700">
        {libros.length > 0 && `${libros.length} ${libros.length === 1 ? 'libro' : 'libros'} en ${genero}`}
      </p>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {libros.map((l) => (
          <LibroCard key={l.id} libro={l} />
        ))}
      </div>
    </section>
  )
}