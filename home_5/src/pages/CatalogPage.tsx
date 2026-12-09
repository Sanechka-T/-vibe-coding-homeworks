import { useState } from 'react'
import { ProductList } from '../components/ProductList'
import { RequestState } from '../components/RequestState'
import { SearchForm } from '../components/SearchForm'
import type { Product, RequestStatus } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: RequestStatus
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export function CatalogPage({
  products,
  status,
  favorites,
  onToggleFavorite,
}: CatalogPageProps) {
  const [query, setQuery] = useState('')

  const filteredProducts =
    query === ''
      ? products
      : products.filter((product) =>
          product.title.toLowerCase().includes(query.toLowerCase()),
        )

  return (
    <section>
      <h1 className="mb-4 text-3xl font-bold text-slate-900">Каталог товаров</h1>

      <SearchForm onSearch={setQuery} />

      {status !== 'success' && <RequestState status={status} />}

      {status === 'success' &&
        query !== '' &&
        filteredProducts.length === 0 && (
          <p className="rounded-lg bg-white p-6 text-center text-slate-700">
            Ничего не найдено
          </p>
        )}

      {status === 'success' && filteredProducts.length > 0 && (
        <ProductList
          products={filteredProducts}
          favorites={favorites}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  )
}
