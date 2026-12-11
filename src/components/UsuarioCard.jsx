import { formatFecha } from '../utils/format'

export default function UsuarioCard({ usuario }) {
  const activos = usuario.prestamos.filter((p) => !p.devuelto).length

  return (
    <article className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <h2 className="font-display text-lg font-bold text-brand-900">{usuario.nombre}</h2>
      <p className="text-sm text-stone-700">{usuario.email}</p>
      <p className="mt-1 text-sm font-medium text-stone-800">
        {activos} {activos === 1 ? 'préstamo activo' : 'préstamos activos'}
      </p>

      {usuario.prestamos.length === 0 ? (
        <p className="mt-4 text-sm text-stone-700">Sin préstamos registrados.</p>
      ) : (
        <ul className="mt-4 divide-y divide-stone-200">
          {usuario.prestamos.map((p) => (
            <li key={p.id} className="py-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-medium">{p.libro.titulo}</p>
                  <p className="text-sm text-stone-700">
                    {p.libro.autor} · ISBN {p.libro.isbn}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    p.devuelto ? 'bg-brand-100 text-brand-900' : 'bg-accent-100 text-accent-700'
                  }`}
                >
                  {p.devuelto ? 'Devuelto' : 'Prestado'}
                </span>
              </div>
              <dl className="mt-1 flex flex-wrap gap-x-4 text-sm text-stone-700">
                <div className="flex gap-1">
                  <dt>Préstamo:</dt>
                  <dd>{formatFecha(p.fechaPrestamo)}</dd>
                </div>
                <div className="flex gap-1">
                  <dt>Devolución:</dt>
                  <dd>{formatFecha(p.fechaDevolucion)}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </article>
  )
}