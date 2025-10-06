'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { useCart } from '@/contexts/CartContext'
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  original_price?: number
  rating: number
  reviews_count: number
  image_url: string
  stock_quantity: number
}

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { data: session } = useSession()
  const { dispatch } = useCart()
  const [isInWishlist, setIsInWishlist] = useState(false)

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image_url
      }
    })
  }

  const handleWishlistToggle = async (e: React.MouseEvent) => {
    e.preventDefault()
    if (!session) {
      window.location.href = '/auth/signin'
      return
    }

    try {
      if (isInWishlist) {
        const response = await fetch(`/api/wishlist?productId=${product.id}`, {
          method: 'DELETE'
        })
        if (response.ok) {
          setIsInWishlist(false)
        }
      } else {
        const response = await fetch('/api/wishlist', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ productId: product.id })
        })
        if (response.ok) {
          setIsInWishlist(true)
        }
      }
    } catch (error) {
      console.error('Wishlist error:', error)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow group">
      <div className="relative overflow-hidden rounded-t-lg">
        <a href={`/product/${product.id}`}>
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </a>
        
        {/* Quick Actions */}
        <div className="absolute top-2 right-2 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={handleWishlistToggle}
            className={`p-2 rounded-full shadow-md transition-colors ${
              isInWishlist 
                ? 'bg-red-500 text-white' 
                : 'bg-white text-gray-600 hover:text-red-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
          </button>
          <a
            href={`/product/${product.id}`}
            className="p-2 bg-white text-gray-600 hover:text-gray-900 rounded-full shadow-md transition-colors"
          >
            <Eye className="h-4 w-4" />
          </a>
        </div>

        {/* Stock Badge */}
        {product.stock_quantity === 0 && (
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-md">
              Out of Stock
            </span>
          </div>
        )}

        {/* Sale Badge */}
        {product.original_price && product.original_price > product.price && (
          <div className="absolute top-2 left-2">
            <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-md">
              Sale
            </span>
          </div>
        )}
      </div>
      
      <div className="p-4">
        <a href={`/product/${product.id}`}>
          <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 hover:text-gray-700">
            {product.name}
          </h3>
        </a>
        
        <div className="flex items-center mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600 ml-2">({product.reviews_count})</span>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
            {product.original_price && (
              <span className="text-sm text-gray-500 line-through">${product.original_price.toFixed(2)}</span>
            )}
          </div>
          <span className="text-xs text-gray-500">
            {product.stock_quantity} in stock
          </span>
        </div>
        
        <button
          onClick={handleAddToCart}
          disabled={product.stock_quantity === 0}
          className="w-full bg-gray-800 hover:bg-gray-900 text-white py-2 px-4 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>{product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
        </button>
      </div>
    </div>
  )
}