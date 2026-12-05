import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import Layout from './components/layout/Layout'
import RotaProtegida from './components/routes/RotaProtegida'
import RotaPublica from './components/routes/RotaPublica'
import Login from './pages/Login'
import Cadastro from './pages/Cadastro'
import Dashboard from './pages/Dashboard'
import Eventos from './pages/Eventos'
import NovoEvento from './pages/NovoEvento'
import EventoDetalhe from './pages/EventoDetalhe'
import EditarEvento from './pages/EditarEvento'
import AdminLayout from './components/layout/AdminLayout'
import RotaAdmin from './components/routes/RotaAdmin'
import AdminPainel from './pages/admin/AdminPainel'
import AdminEventos from './pages/admin/AdminEventos'
import AdminCategorias from './pages/admin/AdminCategorias'
import AdminUsuarios from './pages/admin/AdminUsuarios'
import AcessoNegado from './pages/AcessoNegado'
import NaoEncontrada from './pages/NaoEncontrada'

// Rotas da aplicação. As de eventos e admin entram nas próximas fases.
function App() {
  return (
    <>
      <Routes>
        {/* Públicas: quem já está logado é redirecionado para "/" */}
        <Route path="/login" element={<RotaPublica><Login /></RotaPublica>} />
        <Route path="/cadastro" element={<RotaPublica><Cadastro /></RotaPublica>} />

        {/* Privadas: Layout (Navbar + Outlet) só aparece com login */}
        <Route element={<RotaProtegida><Layout /></RotaProtegida>}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/eventos/novo" element={<NovoEvento />} />
          <Route path="/eventos/:id" element={<EventoDetalhe />} />
          <Route path="/eventos/:id/editar" element={<EditarEvento />} />
          <Route path="/acesso-negado" element={<AcessoNegado />} />

          {/* Área admin: rotas aninhadas dentro de RotaAdmin + AdminLayout (abas + Outlet) */}
          <Route path="/admin" element={<RotaAdmin><AdminLayout /></RotaAdmin>}>
            <Route index element={<AdminPainel />} />
            <Route path="eventos" element={<AdminEventos />} />
            <Route path="categorias" element={<AdminCategorias />} />
            <Route path="usuarios" element={<AdminUsuarios />} />
          </Route>
        </Route>

        <Route path="*" element={<NaoEncontrada />} />
      </Routes>

      {/* Toasts (mensagens de sucesso/erro) aparecem aqui */}
      <Toaster richColors position="top-right" />
    </>
  )
}

export default App
