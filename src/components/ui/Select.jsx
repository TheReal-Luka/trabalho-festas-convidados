// Lista de opções controlada (como o <select> do Perfil na aula 04). As <option> vêm como children.
function Select({ label, name, erro, children, ...resto }) {
  return (
    <div>
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
          {label}
        </label>
      )}
      <select
        id={name}
        name={name}
        className={`mt-1 w-full rounded-lg border bg-white p-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-500 ${
          erro ? 'border-red-400' : 'border-gray-300'
        }`}
        {...resto}
      >
        {children}
      </select>
      {erro && <p className="mt-1 text-xs text-red-600">{erro}</p>}
    </div>
  )
}

export default Select
