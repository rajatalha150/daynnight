import Header from '@/components/Header'
import Footer from '@/components/Footer'

export default function ElectronicsPage() {
  return (
    <main>
      <Header />
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Electronics Accessories</h1>
          <p className="text-gray-600 mb-8">Latest tech accessories and gadgets for modern living.</p>
          <div className="text-center py-16">
            <p className="text-gray-500">Products coming soon...</p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  )
}