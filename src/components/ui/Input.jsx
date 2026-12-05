// Campo de formulário com rótulo. É "controlado": value e onChange vêm do componente pai.
function Input({ label, name, erro, ...resto }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700">
        {label}
      </label>
      <input
        id={name}
        name={name}
        className={`mt-1.5 min-h-11 w-full rounded-xl border bg-white px-3.5 py-2 text-base text-gray-900 transition-colors duration-150 placeholder:text-gray-400 hover:border-gray-400 focus:border-brand-600 sm:min-h-10 sm:text-sm ${
          erro ? 'border-red-700' : 'border-gray-300'
        }`}
        {...resto}
      />
      {erro && <p className="mt-1.5 text-sm text-red-700">{erro}</p>}
    </div>
  )
}

export default Input
