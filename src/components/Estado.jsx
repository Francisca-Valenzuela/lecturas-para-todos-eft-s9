// Cubre los estados de carga, error y vacío de cualquier listado.
export default function Estado({ loading, error, vacio, mensajeVacio, onRetry }) {
  if (loading)
    return (
      <p role="status" className="flex items-center gap-3 py-10 text-stone-700">
        <span className="size-5 rounded-full border-2 border-brand-600 border-t-transparent motion-safe:animate-spin" />
        Cargando…
      </p>
    )
  if (error)
    return (
      <div role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-900">
        <p>No pudimos cargar la información. {error}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 min-h-11 rounded-lg bg-red-800 px-4 text-sm font-medium text-white hover:bg-red-900"
        >
          Reintentar
        </button>
      </div>
    )
  if (vacio) return <p className="py-10 text-stone-700">{mensajeVacio}</p>
  return null
}