import { ProductCard } from './ProductCard'
import type { Product } from '../types'

interface ProductListProps {
  products: Product[]
  favorites: number[]
  onToggleFavorite: (id: number) => void
}

export function ProductList({
  products,
  favorites,
  onToggleFavorite,
}: ProductListProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favorites.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  )
}
