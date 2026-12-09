import { Link } from 'react-router-dom'
import { ProductList } from '../components/ProductList'
import { RequestState } from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface FavoritesPageProps {
  products: Product[]
  status: RequestStatus
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export function FavoritesPage({
  products,
  status,
  favorites,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favorites.includes(product.id),
  )

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold text-slate-900">Избранное</h1>

      {status !== 'success' && <RequestState status={status} />}

      {status === 'success' && favoriteProducts.length === 0 && (
        <p className="rounded-lg bg-white p-6 text-center text-slate-700">
          В избранном пока ничего нет
        </p>
      )}

      {status === 'success' && favoriteProducts.length > 0 && (
        <ProductList
          products={favoriteProducts}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}

      {status === 'success' && favoriteProducts.length > 0 && (
        <p className="mt-4 text-sm text-slate-600">
          <Link to="/" className="font-semibold text-slate-800 underline">
            Перейти в каталог
          </Link>
        </p>
      )}
    </section>
  )
}
