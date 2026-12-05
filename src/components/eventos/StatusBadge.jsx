import Badge from '../ui/Badge'

// Cada status tem uma cor e um texto.
const cores = {
  planejado: 'bg-blue-100 text-blue-700',
  confirmado: 'bg-green-100 text-green-700',
  realizado: 'bg-brand-100 text-brand-700',
  cancelado: 'bg-red-100 text-red-700',
}

const textos = {
  planejado: 'Planejado',
  confirmado: 'Confirmado',
  realizado: 'Realizado',
  cancelado: 'Cancelado',
}

function StatusBadge({ status }) {
  return <Badge className={cores[status]}>{textos[status] ?? status}</Badge>
}

export default StatusBadge
