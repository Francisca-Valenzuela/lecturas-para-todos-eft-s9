import { Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import LibrosPage from './pages/LibrosPage'
import NotFound from './pages/NotFound'
import UsuariosPage from './pages/UsuariosPage'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<UsuariosPage />} />
        <Route path="libros" element={<LibrosPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}