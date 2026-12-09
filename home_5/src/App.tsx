import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { CatalogPage } from './pages/CatalogPage'
import { FavoritesPage } from './pages/FavoritesPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'
import type { Product, ProductsResponse, RequestStatus } from './types'

function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<RequestStatus>('loading')
  const [favorites, setFavorites] = useState<number[]>([])

  useEffect(() => {
    let canceled = false

    const loadProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=30')

        if (!response.ok) {
          throw new Error('Request failed')
        }

        const data: ProductsResponse = await response.json()

        if (!canceled) {
          setProducts(data.products)
          setStatus('success')
        }
      } catch {
        if (!canceled) {
          setStatus('error')
        }
      }
    }

    loadProducts()

    return () => {
      canceled = true
    }
  }, [])

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id)
        ? current.filter((favoriteId) => favoriteId !== id)
        : [...current, id],
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <Navigation favoritesCount={favorites.length} />

      <main className="mx-auto w-full max-w-6xl px-4 py-6">
        <Routes>
          <Route
            path="/"
            element={
              <CatalogPage
                products={products}
                status={status}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                products={products}
                status={status}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id"
            element={
              <ProductPage
                products={products}
                status={status}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
              />
            }
          />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
