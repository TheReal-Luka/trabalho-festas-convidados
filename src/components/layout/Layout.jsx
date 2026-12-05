import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

// Igual ao Layout da aula 05: a Navbar fica fixa e o Outlet mostra a página da rota atual.
function Layout() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-6xl p-4 md:p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
