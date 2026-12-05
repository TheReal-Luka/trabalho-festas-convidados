import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, PartyPopper, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../../contexts/AuthContext'

// Classe do link muda se ele é a página atual (NavLink informa isActive).
function classeLink({ isActive }) {
  return `rounded-lg px-3 py-2 text-sm font-semibold transition ${
    isActive ? 'bg-brand-100 text-brand-700' : 'text-gray-600 hover:bg-gray-100'
  }`
}

function Navbar() {
  const { perfil, isAdmin, logout } = useAuth()
  const navigate = useNavigate()
  // State (aula 03): controla se o menu do celular está aberto.
  const [menuAberto, setMenuAberto] = useState(false)

  async function handleLogout() {
    await logout()
    toast.success('Você saiu da conta.')
    navigate('/login')
  }

  const links = (
    <>
      <NavLink to="/" end className={classeLink} onClick={() => setMenuAberto(false)}>
        Início
      </NavLink>
      <NavLink to="/eventos" className={classeLink} onClick={() => setMenuAberto(false)}>
        Meus eventos
      </NavLink>
      {/* Renderização condicional (aula 05): o menu Admin só aparece para admin. */}
      {isAdmin && (
        <NavLink to="/admin" className={classeLink} onClick={() => setMenuAberto(false)}>
          Admin
        </NavLink>
      )}
    </>
  )

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 text-lg font-bold text-brand-600">
            <PartyPopper className="h-6 w-6 text-accent-500" />
            Festas
          </span>
          {/* Links na barra: só em telas médias para cima */}
          <div className="hidden gap-1 md:flex">{links}</div>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <span className="text-sm text-gray-600">
            {perfil?.nome}
            {isAdmin && (
              <span className="ml-2 rounded-full bg-accent-500 px-2 py-0.5 text-xs font-bold text-white">
                admin
              </span>
            )}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>

        {/* Botão hambúrguer: só no celular */}
        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
          aria-label="Abrir menu"
        >
          {menuAberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu do celular */}
      {menuAberto && (
        <div className="flex flex-col gap-1 border-t border-gray-100 px-4 py-3 md:hidden">
          {links}
          <p className="px-3 pt-2 text-sm text-gray-500">{perfil?.nome}</p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 rounded-lg px-3 py-2 text-left text-sm font-semibold text-gray-600 hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
