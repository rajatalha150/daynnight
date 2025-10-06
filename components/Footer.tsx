'use client'

import { useState } from 'react'
import { Facebook, Instagram, Youtube, Twitter, CreditCard, Smartphone } from 'lucide-react'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      })
      const data = await response.json()
      setMessage(data.message || 'Subscribed successfully!')
      setEmail('')
    } catch (error) {
      setMessage('Failed to subscribe. Please try again.')
    }
  }
  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
              <li><a href="/faq" className="text-gray-300 hover:text-white transition-colors">FAQs</a></li>
              <li><a href="/privacy" className="text-gray-300 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="/terms" className="text-gray-300 hover:text-white transition-colors">Terms & Conditions</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">📞 (516) 968-0205</li>
              <li className="text-gray-300">✉️ support@daynightsupplies.com</li>
              <li className="text-gray-300">🕒 24/7 Support Available</li>
              <li className="text-gray-300">📍 Long Island, NY 11580</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Why Shop With Us?</h3>
            <ul className="space-y-2 text-gray-300">
              <li>✅ 24/7 Customer Support</li>
              <li>✅ Fast & Secure Delivery</li>
              <li>✅ 100% Original Products</li>
              <li>✅ Easy Returns</li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">Subscribe for exclusive deals & updates</p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email"
                  required
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-r-lg transition-colors"
                >
                  Subscribe
                </button>
              </div>
              {message && (
                <p className={`text-sm ${message.includes('success') ? 'text-green-400' : 'text-red-400'}`}>
                  {message}
                </p>
              )}
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-4 mb-4 md:mb-0">
              <span className="text-gray-300">Payment Methods:</span>
              <div className="flex items-center space-x-2">
                <CreditCard className="h-6 w-6 text-gray-400" />
                <Smartphone className="h-6 w-6 text-gray-400" />
                <span className="text-sm text-gray-400">Visa, MasterCard, PayPal, Apple Pay</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-gray-300">Follow Us:</span>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div className="text-center text-gray-400 text-sm mt-4">
            © 2024 Day & Night Inc. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}