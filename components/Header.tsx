'use client'

import { useState } from 'react'
import { useSession, signOut } from 'next-auth/react'
import { Search, ShoppingCart, User, Heart, Sun, Moon, LogOut } from 'lucide-react'
import { useCart } from '@/contexts/CartContext'
import Cart from './Cart'

export default function Header() {
  const { state } = useCart()
  const { data: session } = useSession()
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <>
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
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
            <a href="/track-order" className="text-gray-300 hover:text-primary-400 font-medium">Track Order</a>
            <a href="/contact" className="text-gray-300 hover:text-primary-400 font-medium">Contact Us</a>
          </nav>

          <div className="hidden md:flex items-center flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="relative w-full">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </form>
          </div>

          <div className="flex items-center space-x-4">
            {session && (
              <a href="/account/wishlist" className="p-2 text-gray-300 hover:text-primary-400">
                <Heart className="h-6 w-6" />
              </a>
            )}
            
            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="p-2 text-gray-300 hover:text-primary-400"
              >
                <User className="h-6 w-6" />
              </button>
              
              {isUserMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50">
                  {session ? (
                    <>
                      <div className="px-4 py-2 text-sm text-gray-700 border-b">
                        {session.user?.name}
                      </div>
                      <a href="/account" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        My Account
                      </a>
                      <a href="/account/orders" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Order History
                      </a>
                      <a href="/account/wishlist" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Wishlist
                      </a>
                      <a href="/track-order" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Track Order
                      </a>
                      <button 
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      >
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <a href="/auth/signin" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Sign In
                      </a>
                      <a href="/auth/signup" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Sign Up
                      </a>
                      <a href="/track-order" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Track Order
                      </a>
                    </>
                  )}
                </div>
              )}
            </div>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="p-2 text-gray-300 hover:text-primary-400 relative"
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {state.itemCount}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
    </>
  )
}