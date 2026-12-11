// Las fechas llegan como AAAA-MM-DD; se fuerza UTC para que no se corran un día.
const formato = new Intl.DateTimeFormat('es-CL', { dateStyle: 'medium', timeZone: 'UTC' })

export const formatFecha = (iso) => formato.format(new Date(iso))