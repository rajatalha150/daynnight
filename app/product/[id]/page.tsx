'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useParams } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProductReviews from '@/components/ProductReviews'
import ProductRecommendations from '@/components/ProductRecommendations'
import { useCart } from '@/contexts/CartContext'
import { useRecentlyViewed } from '@/hooks/useRecentlyViewed'
import { Star, ShoppingCart, Heart, ArrowLeft, Plus, Minus, Package, Truck, Shield } from 'lucide-react'

interface Product {
  id: number
  name: string
  description: string
  price: number
  original_price?: number
  rating: number
  reviews_count: number
  stock_quantity: number
  sku: string
  weight: number
  dimensions: string
  tags: string[]
  category_name: string
  images: Array<{
    id: number
    image_url: string
    alt_text: string
  }>
  variants: Array<{
    id: number
    name: string
    value: string
    price_modifier: number
    stock_quantity: number
  }>
}

export default function ProductDetailPage() {
  const params = useParams()
  const { data: session } = useSession()
  const { dispatch } = useCart()
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [isInWishlist, setIsInWishlist] = useState(false)

  useEffect(() => {
    if (params.id) {
      fetchProduct(params.id as string)
    }
  }, [params.id])

  useRecentlyViewed(product?.id || 0, session?.user?.id)

  const fetchProduct = async (id: string) => {
    try {
      const response = await fetch(`/api/products/${id}`)
      const data = await response.json()
      if (data.success) {
        setProduct(data.product)
      }
    } catch (error) {
      console.error('Failed to fetch product:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleAddToCart = () => {
    if (!product) return
    
    for (let i = 0; i < quantity; i++) {
      dispatch({
        type: 'ADD_ITEM',
        payload: {
          id: product.id,
          name: product.name,
          price: getCurrentPrice(),
          image_url: product.images[0]?.image_url || ''
        }
      })
    }
  }

  const handleWishlistToggle = async () => {
    if (!session || !product) {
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

  const getCurrentPrice = () => {
    if (!product) return 0
    let price = product.price
    Object.entries(selectedVariants).forEach(([variantName, variantValue]) => {
      const variant = product.variants.find(v => v.name === variantName && v.value === variantValue)
      if (variant) {
        price += variant.price_modifier
      }
    })
    return price
  }

  const getAvailableStock = () => {
    if (!product) return 0
    return product.stock_quantity
  }

  if (isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
        <Footer />
      </>
    )
  }

  if (!product) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h1>
            <a href="/" className="text-blue-600 hover:text-blue-800">Back to Home</a>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  const variantGroups = product.variants.reduce((acc, variant) => {
    if (!acc[variant.name]) {
      acc[variant.name] = []
    }
    acc[variant.name].push(variant)
    return acc
  }, {} as Record<string, typeof product.variants>)

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-6"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back
          </button>

          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6">
              {/* Product Images */}
              <div>
                <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                  <img
                    src={product.images[selectedImage]?.image_url || product.images[0]?.image_url}
                    alt={product.images[selectedImage]?.alt_text || product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.map((image, index) => (
                      <button
                        key={image.id}
                        onClick={() => setSelectedImage(index)}
                        className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 ${
                          selectedImage === index ? 'border-gray-900' : 'border-transparent'
                        }`}
                      >
                        <img
                          src={image.image_url}
                          alt={image.alt_text}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div>
                <div className="mb-4">
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                  <div className="flex items-center mb-4">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-5 w-5 ${
                            i < Math.floor(product.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">({product.reviews_count} reviews)</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center space-x-4 mb-2">
                    <span className="text-3xl font-bold text-gray-900">${getCurrentPrice().toFixed(2)}</span>
                    {product.original_price && (
                      <span className="text-xl text-gray-500 line-through">${product.original_price.toFixed(2)}</span>
                    )}
                  </div>
                  <p className="text-gray-600">{product.description}</p>
                </div>

                {/* Variants */}
                {Object.entries(variantGroups).map(([variantName, variants]) => (
                  <div key={variantName} className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      {variantName}
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {variants.map((variant) => (
                        <button
                          key={variant.id}
                          onClick={() => setSelectedVariants(prev => ({
                            ...prev,
                            [variantName]: variant.value
                          }))}
                          className={`px-4 py-2 border rounded-md text-sm font-medium ${
                            selectedVariants[variantName] === variant.value
                              ? 'border-gray-900 bg-gray-900 text-white'
                              : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                          }`}
                        >
                          {variant.value}
                          {variant.price_modifier !== 0 && (
                            <span className="ml-1">
                              ({variant.price_modifier > 0 ? '+' : ''}${variant.price_modifier.toFixed(2)})
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                {/* Quantity */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity
                  </label>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="px-4 py-2 border border-gray-300 rounded-md min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(Math.min(getAvailableStock(), quantity + 1))}
                      className="p-2 border border-gray-300 rounded-md hover:bg-gray-50"
                      disabled={quantity >= getAvailableStock()}
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                    <span className="text-sm text-gray-600">
                      {getAvailableStock()} in stock
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-4 mb-6">
                  <button
                    onClick={handleAddToCart}
                    disabled={getAvailableStock() === 0}
                    className="flex-1 bg-gray-900 text-white py-3 px-6 rounded-md hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                  >
                    <ShoppingCart className="h-5 w-5" />
                    <span>{getAvailableStock() === 0 ? 'Out of Stock' : 'Add to Cart'}</span>
                  </button>
                  <button
                    onClick={handleWishlistToggle}
                    className={`p-3 border rounded-md ${
                      isInWishlist 
                        ? 'border-red-300 bg-red-50 text-red-600' 
                        : 'border-gray-300 bg-white text-gray-600 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {/* Product Details */}
                <div className="border-t border-gray-200 pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Package className="h-4 w-4" />
                      <span>SKU: {product.sku}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Truck className="h-4 w-4" />
                      <span>Free shipping</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <Shield className="h-4 w-4" />
                      <span>1 year warranty</span>
                    </div>
                  </div>
                  
                  {product.tags && product.tags.length > 0 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Tags</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Weight:</span>
                      <span className="ml-2 text-gray-600">{product.weight} lbs</span>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Dimensions:</span>
                      <span className="ml-2 text-gray-600">{product.dimensions}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="bg-white rounded-lg shadow-sm mt-8 p-6">
            <ProductReviews 
              productId={product.id} 
              userId={session?.user?.id} 
            />
          </div>

          {/* Recommendations */}
          <ProductRecommendations 
            productId={product.id}
            title="Related Products"
          />
        </div>
      </div>
      <Footer />
    </>
  )
}