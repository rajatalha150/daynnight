'use client'

import { useEffect, useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Clock, Zap, ShoppingCart, Percent } from 'lucide-react'

export default function DealsPage() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 23,
    minutes: 45,
    seconds: 30
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 }
        }
        return { hours: 23, minutes: 59, seconds: 59 }
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const deals = [
    {
      id: 1,
      name: "Premium Skincare Set",
      originalPrice: 89.99,
      salePrice: 54.99,
      discount: 39,
      image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=400&fit=crop",
      stock: 12
    },
    {
      id: 2,
      name: "Smart Fitness Tracker",
      originalPrice: 199.99,
      salePrice: 129.99,
      discount: 35,
      image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop",
      stock: 8
    },
    {
      id: 3,
      name: "Kitchen Appliance Bundle",
      originalPrice: 149.99,
      salePrice: 89.99,
      discount: 40,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop",
      stock: 5
    }
  ]

  return (
    <main>
      <Header />
      
      <div className="bg-gradient-to-r from-red-500 to-orange-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center mb-4">
            <Zap className="h-12 w-12 text-yellow-300" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Deals of the Day</h1>
          <p className="text-xl text-red-100 mb-8">
            Limited time offers - Save up to 40% on selected items
          </p>
          
          <div className="bg-white bg-opacity-20 rounded-lg p-6 max-w-md mx-auto">
            <div className="flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-white mr-2" />
              <span className="text-white font-semibold">Time Remaining:</span>
            </div>
            <div className="flex justify-center space-x-4 text-white">
              <div className="text-center">
                <div className="text-2xl font-bold bg-white bg-opacity-20 rounded px-3 py-2">
                  {timeLeft.hours.toString().padStart(2, '0')}
                </div>
                <div className="text-xs mt-1">Hours</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold bg-white bg-opacity-20 rounded px-3 py-2">
                  {timeLeft.minutes.toString().padStart(2, '0')}
                </div>
                <div className="text-xs mt-1">Minutes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold bg-white bg-opacity-20 rounded px-3 py-2">
                  {timeLeft.seconds.toString().padStart(2, '0')}
                </div>
                <div className="text-xs mt-1">Seconds</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {deals.map((deal) => (
              <div key={deal.id} className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-red-200">
                <div className="relative">
                  <img
                    src={deal.image}
                    alt={deal.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    -{deal.discount}%
                  </div>
                  <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 px-2 py-1 rounded text-xs font-medium">
                    Only {deal.stock} left!
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="font-semibold text-gray-900 mb-3">{deal.name}</h3>
                  
                  <div className="flex items-center space-x-2 mb-4">
                    <span className="text-2xl font-bold text-red-600">${deal.salePrice}</span>
                    <span className="text-lg text-gray-500 line-through">${deal.originalPrice}</span>
                  </div>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm text-gray-600 mb-1">
                      <span>Stock Level</span>
                      <span>{deal.stock} remaining</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-red-500 h-2 rounded-full" 
                        style={{ width: `${(deal.stock / 20) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2">
                    <ShoppingCart className="h-4 w-4" />
                    <span>Grab This Deal</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-gray-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Percent className="h-12 w-12 text-primary-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Never Miss a Deal</h2>
          <p className="text-gray-600 mb-8">
            New deals every day at midnight. Set up notifications to be the first to know about flash sales and exclusive offers.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🔔</div>
              <h3 className="font-semibold text-gray-900 mb-2">Daily Notifications</h3>
              <p className="text-sm text-gray-600">Get alerts for new deals</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-semibold text-gray-900 mb-2">Flash Sales</h3>
              <p className="text-sm text-gray-600">Limited time lightning deals</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <div className="text-2xl mb-2">🎯</div>
              <h3 className="font-semibold text-gray-900 mb-2">Exclusive Access</h3>
              <p className="text-sm text-gray-600">Member-only special offers</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}