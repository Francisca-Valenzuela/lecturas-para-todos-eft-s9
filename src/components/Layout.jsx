import { NavLink, Outlet } from 'react-router-dom'
import { BookIcon, UsersIcon } from './Icons'

const link = ({ isActive }) =>
  `inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors ${
    isActive ? 'bg-white text-brand-900' : 'text-brand-100 hover:bg-brand-600 hover:text-white'
  }`

export default function Layout() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded focus:bg-white focus:px-3 focus:py-2"
      >
        Saltar al contenido
      </a>
      <header className="bg-brand-700">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-bold text-white">Lecturas para Todos</p>
          <nav aria-label="Principal" className="flex gap-2">
            <NavLink to="/" end className={link}>
              <UsersIcon /> Préstamos
            </NavLink>
            <NavLink to="/libros" className={link}>
              <BookIcon /> Libros
            </NavLink>
          </nav>
        </div>
      </header>
      <main id="contenido" className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </>
  )
}