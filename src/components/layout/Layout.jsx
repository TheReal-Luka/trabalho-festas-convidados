import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

// Igual ao Layout da aula 05: a Navbar fica fixa e o Outlet mostra a página da rota atual.
function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 md:px-6 md:py-10">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
