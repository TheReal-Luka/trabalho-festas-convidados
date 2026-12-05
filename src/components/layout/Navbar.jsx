import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Menu, X, PartyPopper, LogOut } from 'lucide-react'
import { toast } from 'sonner'
import { useAuth } from '../../contexts/AuthContext'

// Classe do link muda se ele é a página atual (NavLink informa isActive).
function classeLink({ isActive }) {
  return `rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
    isActive ? 'bg-brand-100 text-brand-800' : 'text-gray-600 hover:bg-gray-100'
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
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-6">
          <span className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-brand-700">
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
            className="flex min-h-10 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-semibold text-gray-600 transition-colors duration-150 hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>

        {/* Botão hambúrguer: só no celular */}
        <button
          onClick={() => setMenuAberto(!menuAberto)}
          className="inline-flex size-11 items-center justify-center rounded-xl text-gray-600 transition-colors duration-150 hover:bg-gray-100 md:hidden"
          aria-label="Abrir menu"
        >
          {menuAberto ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Menu do celular */}
      {menuAberto && (
        <div className="animate-fade-in flex flex-col gap-1 border-t border-gray-200 px-4 py-3 md:hidden">
          {links}
          <p className="px-3 pt-2 text-sm text-gray-500">{perfil?.nome}</p>
          <button
            onClick={handleLogout}
            className="flex min-h-11 items-center gap-1.5 rounded-xl px-3 py-2 text-left text-sm font-semibold text-gray-600 transition-colors duration-150 hover:bg-gray-100"
          >
            <LogOut className="h-4 w-4" /> Sair
          </button>
        </div>
      )}
    </nav>
  )
}

export default Navbar
