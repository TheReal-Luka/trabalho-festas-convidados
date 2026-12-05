import { AlertCircle } from 'lucide-react'
import Button from './Button'

// Mensagem amigável de erro com botão "tentar de novo" (que chama refetch do TanStack Query).
function ErrorMessage({ mensagem = 'Não foi possível carregar os dados.', onTentarDeNovo }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <AlertCircle className="mx-auto h-8 w-8 text-red-500" />
      <p className="mt-2 font-semibold text-red-700">{mensagem}</p>
      {onTentarDeNovo && (
        <Button variante="secundario" onClick={onTentarDeNovo} className="mt-3">
          Tentar de novo
        </Button>
      )}
    </div>
  )
}

export default ErrorMessage
