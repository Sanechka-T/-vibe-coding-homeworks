import { Link, useParams } from 'react-router-dom'
import { RequestState } from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface ProductPageProps {
  products: Product[]
  status: RequestStatus
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export function ProductPage({
  products,
  status,
  favorites,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams()

  const product = products.find((item) => String(item.id) === id)

  if (status !== 'success') {
    return (
      <section>
        <h1 className="mb-4 text-3xl font-bold text-slate-900">Товар</h1>
        <RequestState status={status} />
      </section>
    )
  }

  if (!product) {
    return (
      <section>
        <h1 className="mb-4 text-3xl font-bold text-slate-900">
          Товар не найден
        </h1>
        <p className="mb-4 rounded-lg bg-white p-6 text-slate-700">
          Такого товара нет в каталоге.
        </p>
        <Link to="/" className="font-semibold text-slate-800 underline">
          Вернуться в каталог
        </Link>
      </section>
    )
  }

  return (
    <section>
      <Link
        to="/"
        className="mb-4 inline-block font-semibold text-slate-700 underline"
      >
        ← В каталог
      </Link>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="mb-2 break-words text-3xl font-bold text-slate-900">
          {product.title}
        </h1>
        <p className="mb-2 break-words text-sm uppercase tracking-wide text-slate-500">
          {product.category}
        </p>
        <p className="mb-6 text-2xl font-bold text-slate-900">{product.price}</p>

        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className="rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 font-semibold text-slate-800"
        >
          {favorites.includes(product.id)
            ? 'Удалить из избранного'
            : 'В избранное'}
        </button>
      </article>
    </section>
  )
}
