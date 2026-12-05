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
        </Route>

        <Route path="*" element={<NaoEncontrada />} />
      </Routes>

      {/* Toasts (mensagens de sucesso/erro) aparecem aqui */}
      <Toaster richColors position="top-right" />
    </>
  )
}

export default App
