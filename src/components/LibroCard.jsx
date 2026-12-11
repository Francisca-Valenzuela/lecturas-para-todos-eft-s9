import { formatFecha } from '../utils/format'

export default function LibroCard({ libro }) {
  return (
    <article className="flex flex-col rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
      <h3 className="font-display text-lg font-bold text-brand-900">{libro.titulo}</h3>
      <p className="text-sm text-stone-700">{libro.autor}</p>
      <p className="text-sm text-stone-700">ISBN {libro.isbn}</p>

      <p className="mt-3 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-brand-100 px-2.5 py-0.5 text-brand-900">
          {libro.copiasDisponibles} {libro.copiasDisponibles === 1 ? 'disponible' : 'disponibles'}
        </span>
        <span className="rounded-full bg-accent-100 px-2.5 py-0.5 text-accent-700">
          {libro.copiasPrestadas} {libro.copiasPrestadas === 1 ? 'prestada' : 'prestadas'}
        </span>
      </p>

      <div className="mt-4 border-t border-stone-200 pt-3">
        <h4 className="text-sm font-semibold text-stone-800">Prestado a</h4>
        {libro.prestatarios.length === 0 ? (
          <p className="text-sm text-stone-700">Todas las copias están en biblioteca.</p>
        ) : (
          <ul className="mt-1 space-y-1 text-sm text-stone-700">
            {libro.prestatarios.map((p) => (
              <li key={p.nombre}>
                {p.nombre} · devuelve el {formatFecha(p.fechaDevolucion)}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}