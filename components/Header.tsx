'use client'

import { Search, ShoppingCart, User, Heart, Sun, Moon } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-gray-800 shadow-sm border-b border-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <img 
              src="/images/logo.png" 
              alt="Day & Night Inc. Logo" 
              className="h-12 md:h-14 w-auto max-w-[200px] md:max-w-[250px] object-contain"
              loading="eager"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
                e.currentTarget.nextElementSibling.style.display = 'flex'
              }}
            />
            <div className="flex items-center space-x-2" style={{display: 'none'}}>
              <div className="flex items-center">
                <Sun className="h-6 w-6 text-yellow-500" />
                <Moon className="h-6 w-6 text-blue-500 -ml-2" />
              </div>
              <span className="text-xl font-bold text-gray-100">Day & Night Inc.</span>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a href="/" className="text-gray-300 hover:text-primary-400 font-medium">Home</a>
            <a href="/categories" className="text-gray-300 hover:text-primary-400 font-medium">Shop by Category</a>
            <a href="/bestsellers" className="text-gray-300 hover:text-primary-400 font-medium">Best Sellers</a>
            <a href="/new" className="text-gray-300 hover:text-primary-400 font-medium">New Arrivals</a>
            <a href="/deals" className="text-gray-300 hover:text-primary-400 font-medium">Deals of the Day</a>
            <a href="/contact" className="text-gray-300 hover:text-primary-400 font-medium">Contact Us</a>
          </nav>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-gray-300 hover:text-primary-400">
              <Heart className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-300 hover:text-primary-400">
              <User className="h-6 w-6" />
            </button>
            <button className="p-2 text-gray-300 hover:text-primary-400 relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">0</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}