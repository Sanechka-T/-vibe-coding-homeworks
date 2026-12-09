import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <h1 className="mb-3 text-3xl font-bold text-slate-900">
        Маршрут не найден
      </h1>
      <p className="mb-4 text-slate-700">Такой страницы в приложении нет.</p>
      <Link to="/" className="font-semibold text-slate-800 underline">
        Перейти в каталог
      </Link>
    </section>
  )
}
