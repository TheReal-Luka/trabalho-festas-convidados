import Modal from './Modal'
import Button from './Button'

// Pergunta "tem certeza?" antes de excluir algo.
function ConfirmDialog({ aberto, titulo, mensagem, onConfirmar, onCancelar, carregando }) {
  return (
    <Modal aberto={aberto} titulo={titulo} onFechar={onCancelar}>
      <p className="text-sm text-gray-600">{mensagem}</p>
      <div className="mt-5 flex justify-end gap-2">
        <Button variante="secundario" onClick={onCancelar}>
          Cancelar
        </Button>
        <Button variante="perigo" onClick={onConfirmar} disabled={carregando}>
          {carregando ? 'Excluindo...' : 'Excluir'}
        </Button>
      </div>
    </Modal>
  )
}

export default ConfirmDialog
