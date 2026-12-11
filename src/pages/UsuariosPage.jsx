import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Estado from '../components/Estado'
import UsuarioCard from '../components/UsuarioCard'
import { fetchUsuarios } from '../store/usuariosSlice'

export default function UsuariosPage() {
  const dispatch = useDispatch()
  const { items, status, error } = useSelector((s) => s.usuarios)

  useEffect(() => {
    dispatch(fetchUsuarios())
  }, [dispatch])

  return (
    <section aria-labelledby="titulo-usuarios">
      <h1 id="titulo-usuarios" className="font-display text-3xl font-bold text-brand-900">
        Usuarios y libros prestados
      </h1>
      <p className="mb-6 mt-1 text-stone-700">Cada usuario con los libros que ha solicitado en préstamo.</p>

      <Estado
        loading={status === 'idle' || status === 'loading'}
        error={error}
        vacio={status === 'ok' && items.length === 0}
        mensajeVacio="Aún no hay usuarios registrados."
        onRetry={() => dispatch(fetchUsuarios())}
      />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((u) => (
          <UsuarioCard key={u.id} usuario={u} />
        ))}
      </div>
    </section>
  )
}