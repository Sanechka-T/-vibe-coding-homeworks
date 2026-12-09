import { Link, NavLink } from 'react-router-dom'

interface NavigationProps {
  favoritesCount: number
}

export function Navigation({ favoritesCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link to="/" className="text-xl font-bold text-slate-900">
          Каталог товаров
        </Link>
        <div className="flex flex-wrap gap-4">
          <NavLink to="/" className="font-semibold text-slate-700">
            Каталог
          </NavLink>
          <NavLink to="/favorites" className="font-semibold text-slate-700">
            Избранное ({favoritesCount})
          </NavLink>
        </div>
      </nav>
    </header>
  )
}
