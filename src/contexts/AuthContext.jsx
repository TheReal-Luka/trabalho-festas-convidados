import { createContext, useContext, useEffect, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { supabase } from '../lib/supabaseClient'
import { useMeuPerfil } from '../hooks/usePerfis'

// Context (aula 04): guarda quem está logado e disponibiliza para qualquer componente.
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const queryClient = useQueryClient()
  const [session, setSession] = useState(null)
  const [carregandoSessao, setCarregandoSessao] = useState(true)

  // useEffect (aula 04): ao abrir o site, recupera a sessão salva e passa a "escutar"
  // logins e logouts. Esse é o único useEffect de dados do projeto.
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setCarregandoSessao(false)
    })

    const { data: escuta } = supabase.auth.onAuthStateChange((_evento, novaSessao) => {
      setSession(novaSessao)
    })

    // Limpeza: para de escutar quando o componente sai da tela.
    return () => escuta.subscription.unsubscribe()
  }, [])

  const user = session?.user ?? null

  // O perfil (nome e admin/usuario) vem da tabela "perfis", via TanStack Query.
  const consultaPerfil = useMeuPerfil(user?.id)
  const perfil = consultaPerfil.data ?? null
  const isAdmin = perfil?.perfil === 'admin'

  // Fica "carregando" até saber se há sessão e, havendo, qual é o perfil.
  const carregando = carregandoSessao || (!!user && consultaPerfil.isLoading)

  async function login(email, senha) {
    const { error } = await supabase.auth.signInWithPassword({ email, password: senha })
    if (error) throw error
  }

  // O "nome" vai em options.data e o trigger do banco o usa para criar o perfil.
  async function cadastrar(nome, email, senha) {
    const { error } = await supabase.auth.signUp({
      email,
      password: senha,
      options: { data: { nome } },
    })
    if (error) throw error
  }

  async function logout() {
    await supabase.auth.signOut()
    queryClient.clear() // apaga o cache para não sobrar dado do usuário anterior
  }

  const valor = { user, perfil, isAdmin, carregando, login, cadastrar, logout }

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}

// Atalho para usar o contexto: useAuth() = useContext(AuthContext).
export function useAuth() {
  return useContext(AuthContext)
}
