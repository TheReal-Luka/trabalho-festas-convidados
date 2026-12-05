import { NavLink, Outlet } from 'react-router-dom'

function classeAba({ isActive }) {
  return `-mb-px min-h-11 border-b-2 px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
    isActive
      ? 'border-brand-600 text-brand-700'
      : 'border-transparent text-gray-500 hover:text-gray-700'
  }`
}

// Layout da área admin (mesma ideia do Layout da aula 05): abas fixas + Outlet com a página.
function AdminLayout() {
  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold">Administração</h1>
      <div className="mb-6 flex overflow-x-auto border-b border-gray-200">
        <NavLink to="/admin" end className={classeAba}>Painel</NavLink>
        <NavLink to="/admin/eventos" className={classeAba}>Todos os eventos</NavLink>
        <NavLink to="/admin/categorias" className={classeAba}>Categorias</NavLink>
        <NavLink to="/admin/usuarios" className={classeAba}>Usuários</NavLink>
      </div>
      <Outlet />
    </section>
  )
}

export default AdminLayout
