import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1 className="font-display text-3xl font-bold text-brand-900">Página no encontrada</h1>
      <Link to="/" className="mt-4 inline-flex min-h-11 items-center font-medium text-brand-700 underline">
        Volver al inicio
      </Link>
    </section>
  )
}