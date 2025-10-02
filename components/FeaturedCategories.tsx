import { Home, Heart, ChefHat, Smartphone, Shield, Zap } from 'lucide-react'

const categories = [
  {
    name: "Home Essentials",
    icon: Home,
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
    href: "/category/home-essentials"
  },
  {
    name: "Personal Care",
    icon: Heart,
    image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=400&h=300&fit=crop",
    href: "/category/personal-care"
  },
  {
    name: "Kitchen & Dining",
    icon: ChefHat,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop",
    href: "/category/kitchen-dining"
  },
  {
    name: "Electronics Accessories",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
    href: "/category/electronics"
  },
  {
    name: "Health & Wellness",
    icon: Shield,
    image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop",
    href: "/category/health-wellness"
  },
  {
    name: "Daily Deals",
    icon: Zap,
    image: "https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=400&h=300&fit=crop",
    href: "/deals"
  }
]

export default function FeaturedCategories() {
  return (
    <section className="py-16 bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-100 mb-12">
          Shop by Category
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <a
                key={category.name}
                href={category.href}
                className="group bg-gray-700 rounded-lg shadow-sm hover:shadow-md transition-shadow overflow-hidden"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-30 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                </div>
                <div className="p-4 text-center">
                  <h3 className="font-medium text-gray-100 group-hover:text-primary-400 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}