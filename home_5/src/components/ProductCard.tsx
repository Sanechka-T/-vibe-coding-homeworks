import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div>
        <h2 className="mb-1 break-words text-lg font-semibold text-slate-900">
          <Link to={`/products/${product.id}`} className="hover:text-slate-700">
            {product.title}
          </Link>
        </h2>
        <p className="mb-2 break-words text-sm uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <p className="text-xl font-bold text-slate-900">{product.price}</p>
      </div>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className="mt-4 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-800"
      >
        {isFavorite ? 'Удалить из избранного' : 'В избранное'}
      </button>
    </article>
  )
}
