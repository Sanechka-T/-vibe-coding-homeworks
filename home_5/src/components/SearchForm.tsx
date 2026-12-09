import { useState, type ChangeEvent, type FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = value.trim()

    if (query === '') {
      setError('Введите название товара')
      return
    }

    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(query)
  }

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <label
        htmlFor="search"
        className="mb-2 block text-sm font-semibold text-slate-700"
      >
        Поиск товаров
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="search"
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Например, phone"
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-slate-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white"
        >
          Найти
        </button>
      </div>
      {error !== '' && <p className="mt-2 text-sm text-red-700">{error}</p>}
    </form>
  )
}
