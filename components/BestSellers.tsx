'use client'

import { Star, ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import { useSession } from 'next-auth/react'
import { useState } from 'react'

const products = [
  {
    id: 1,
    name: "Premium Coffee Maker",
    price: 89.99,
    originalPrice: 119.99,
    rating: 4.8,
    reviews: 124,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&h=400&fit=crop",
    badge: "Best Seller"
  },
  {
    id: 2,
    name: "Organic Face Moisturizer",
    price: 24.99,
    rating: 4.9,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 3,
    name: "Wireless Bluetooth Earbuds",
    price: 79.99,
    originalPrice: 99.99,
    rating: 4.7,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 4,
    name: "Stainless Steel Water Bottle",
    price: 19.99,
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "Essential Oil Diffuser",
    price: 34.99,
    originalPrice: 49.99,
    rating: 4.8,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop",
    badge: "Sale"
  },
  {
    id: 6,
    name: "Bamboo Cutting Board Set",
    price: 29.99,
    rating: 4.7,
    reviews: 92,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop"
  }
]

function ProductActions({ product }: { product: any }) {
  const { dispatch } = useCart()
  const { data: session } = useSession()
  const [isInWishlist, setIsInWishlist] = useState(false)

  const handleAddToCart = () => {
    dispatch({
      type: 'ADD_ITEM',
      payload: {
        id: product.id,
        name: product.name,
        price: product.price,
        image_url: product.image
      }
    })
  }

  const handleWishlistToggle = async () => {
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
    <div className="space-y-2">
      <div className="flex space-x-2">
        <button 
          onClick={handleAddToCart}
          className="flex-1 bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
        >
          <ShoppingCart className="h-4 w-4" />
          <span>Add to Cart</span>
        </button>
        <button
          onClick={handleWishlistToggle}
          className={`p-2 rounded-lg border transition-colors ${
            isInWishlist 
              ? 'bg-red-50 border-red-200 text-red-600' 
              : 'bg-gray-50 border-gray-200 text-gray-600 hover:text-red-600'
          }`}
        >
          <Heart className={`h-4 w-4 ${isInWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>
    </div>
  )
}

export default function BestSellers() {
  return (
    <section className="py-16 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-100 mb-12">
          Best Sellers
        </h2>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow group border border-gray-700">
              <a href={`/product/${product.id}`} className="block">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {product.badge && (
                  <span className={`absolute top-3 left-3 px-2 py-1 text-xs font-medium rounded ${
                    product.badge === 'Best Seller' ? 'bg-green-100 text-green-800' :
                    product.badge === 'New' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {product.badge}
                  </span>
                )}
              </div>
              
              </a>
              <div className="p-4">
                <a href={`/product/${product.id}`}>
                  <h3 className="font-medium text-gray-100 mb-2 line-clamp-2 hover:text-gray-300">{product.name}</h3>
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
                  <span className="text-sm text-gray-400 ml-2">({product.reviews})</span>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-100">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
                    )}
                  </div>
                </div>
                
                <div className="p-4">
                  <a
                    href={`/product/${product.id}`}
                    className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2 mb-2 block text-center"
                  >
                    <span>View Details</span>
                  </a>
                  <ProductActions product={product} />
                </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}