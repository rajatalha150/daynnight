import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Star, ShoppingCart, Sparkles } from 'lucide-react'

const newProducts = [
  {
    id: 1,
    name: "Smart Home Assistant",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    badge: "Just Arrived"
  },
  {
    id: 2,
    name: "Eco-Friendly Lunch Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop",
    badge: "New"
  },
  {
    id: 3,
    name: "Wireless Charging Pad",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=400&fit=crop",
    badge: "Latest"
  }
]

export default function NewArrivalsPage() {
  return (
    <main>
      <Header />
      
      <div className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Sparkles className="h-12 w-12 text-purple-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">New Arrivals</h1>
            <p className="text-xl text-gray-600 mb-8">
              Fresh products added weekly - be the first to discover something amazing
            </p>
            <div className="inline-flex items-center bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-medium">
              🎉 New products every Tuesday & Friday
            </div>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {newProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute top-3 left-3 bg-green-100 text-green-800 px-2 py-1 text-xs font-medium rounded">
                    {product.badge}
                  </span>
                </div>
                
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-2">{product.name}</h3>
                  <div className="flex items-center mb-4">
                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                  </div>
                  <button className="w-full bg-primary-500 hover:bg-primary-600 text-white py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Stay Updated on New Arrivals</h2>
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter and be the first to know about new products, exclusive previews, and early access deals.
            </p>
            <div className="flex max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <button className="bg-primary-500 hover:bg-primary-600 text-white px-6 py-2 rounded-r-lg font-medium transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}