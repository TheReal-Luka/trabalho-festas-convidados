import { createClient } from '@supabase/supabase-js'

// As chaves vêm do arquivo .env (variáveis que começam com VITE_ ficam visíveis no front).
// Só usamos a chave "anon": ela é pública e quem protege os dados é o RLS no banco.
const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error('Faltam VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY no arquivo .env')
}

export const supabase = createClient(url, anonKey)

// SOMENTE em desenvolvimento (npm run dev): deixa o cliente acessível no Console do
// navegador para os testes de permissão (docs/TESTES_PERMISSAO.md). No build de produção
// (Vercel) import.meta.env.DEV é false e este trecho é descartado.
if (import.meta.env.DEV) {
  window.supabase = supabase
}
