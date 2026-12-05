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
        className={`mt-1.5 min-h-11 w-full rounded-xl border bg-white px-3 py-2 text-base text-gray-900 transition-colors duration-150 hover:border-gray-400 focus:border-brand-600 sm:min-h-10 sm:text-sm ${
          erro ? 'border-red-700' : 'border-gray-300'
        }`}
        {...resto}
      >
        {children}
      </select>
      {erro && <p className="mt-1.5 text-sm text-red-700">{erro}</p>}
    </div>
  )
}

export default Select
