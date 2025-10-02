import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { MapPin, Phone, Mail, Clock, MessageCircle, Headphones } from 'lucide-react'

export default function ContactPage() {
  return (
    <main>
      <Header />
      
      <div className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-100 mb-4">Contact Us</h1>
            <p className="text-xl text-gray-300">
              We're here to help! Reach out to us anytime for support, questions, or feedback.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl font-bold text-gray-100 mb-6">Get in Touch</h2>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-900 p-3 rounded-lg">
                    <Phone className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-100">Phone Support</h3>
                    <p className="text-gray-300">(516) 968-0205</p>
                    <p className="text-sm text-gray-400">Available 24/7 for your convenience</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-900 p-3 rounded-lg">
                    <Mail className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-100">Email Support</h3>
                    <p className="text-gray-300">support@daynightsupplies.com</p>
                    <p className="text-sm text-gray-400">Response within 2-4 hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-900 p-3 rounded-lg">
                    <MessageCircle className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-100">Live Chat</h3>
                    <p className="text-gray-300">Available on our website</p>
                    <p className="text-sm text-gray-400">Instant support during business hours</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="bg-primary-900 p-3 rounded-lg">
                    <MapPin className="h-6 w-6 text-primary-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-100">Office Address</h3>
                    <p className="text-gray-300">Long Island, NY 11580</p>
                    <p className="text-sm text-gray-400">Visit us Monday - Friday, 9 AM - 6 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 p-6 bg-gray-700 rounded-lg border border-gray-600">
                <div className="flex items-center mb-3">
                  <Headphones className="h-6 w-6 text-primary-400 mr-2" />
                  <h3 className="font-semibold text-gray-100">24/7 Customer Support</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  Our dedicated support team is available around the clock to assist you with orders, 
                  returns, product questions, and any other inquiries you may have.
                </p>
              </div>
            </div>

            <div>
              <div className="bg-gray-700 rounded-lg shadow-sm p-8 border border-gray-600">
                <h2 className="text-2xl font-bold text-gray-100 mb-6">Send us a Message</h2>
                
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="John"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-200 mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 bg-gray-600 border border-gray-500 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="Doe"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      className="w-full px-3 py-2 bg-gray-600 border border-gray-500 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="john@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Subject
                    </label>
                    <select className="w-full px-3 py-2 bg-gray-600 border border-gray-500 text-gray-100 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent">
                      <option>General Inquiry</option>
                      <option>Order Support</option>
                      <option>Product Question</option>
                      <option>Return/Exchange</option>
                      <option>Technical Issue</option>
                      <option>Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-200 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      className="w-full px-3 py-2 bg-gray-600 border border-gray-500 text-gray-100 placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                      placeholder="How can we help you today?"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary-500 hover:bg-primary-600 text-white py-3 px-6 rounded-lg font-medium transition-colors"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-900 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-100 mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div>
              <h3 className="font-semibold text-gray-100 mb-2">What are your shipping options?</h3>
              <p className="text-gray-300 text-sm">We offer free standard shipping on orders over $50, with express options available.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-100 mb-2">What is your return policy?</h3>
              <p className="text-gray-300 text-sm">Easy 30-day returns on all items in original condition with receipt.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-100 mb-2">Do you offer international shipping?</h3>
              <p className="text-gray-300 text-sm">Currently we ship within the US, with international expansion planned for 2024.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-100 mb-2">How can I track my order?</h3>
              <p className="text-gray-300 text-sm">You'll receive a tracking number via email once your order ships.</p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}