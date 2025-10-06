'use client';

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { TrendingUp, Package, DollarSign, Eye, ShoppingCart } from 'lucide-react';

interface SalesData {
  date: string;
  total_units: number;
  total_revenue: number;
  products_sold: number;
}

interface ProductData {
  id: number;
  name: string;
  total_sold: number;
  total_revenue: number;
  total_views: number;
  total_cart_adds: number;
}

interface Summary {
  total_units: number;
  total_revenue: number;
  active_products: number;
  avg_daily_revenue: number;
}

export default function AnalyticsPage() {
  const { data: session, status } = useSession();
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [productData, setProductData] = useState<ProductData[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [days, setDays] = useState(7);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (status === 'loading') return;
    if (!session || session.user?.email !== 'admin@daynightsupplies.com') {
      redirect('/auth/signin');
    }
  }, [session, status]);

  useEffect(() => {
    fetchAnalytics();
  }, [days]);

  const fetchAnalytics = async () => {
    setIsLoading(true);
    try {
      const [salesRes, productsRes, summaryRes] = await Promise.all([
        fetch(`/api/analytics?type=sales&days=${days}`),
        fetch(`/api/analytics?type=products&days=${days}`),
        fetch(`/api/analytics?type=summary&days=${days}`)
      ]);

      const [salesData, productsData, summaryData] = await Promise.all([
        salesRes.json(),
        productsRes.json(),
        summaryRes.json()
      ]);

      setSalesData(salesData.sales || []);
      setProductData(productsData.products || []);
      setSummary(summaryData.summary || null);
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (status === 'loading' || isLoading) {
    return (
      <>
        <Header />
        <div className="min-h-screen bg-gray-50 flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Sales Analytics</h1>
            <select
              value={days}
              onChange={(e) => setDays(parseInt(e.target.value))}
              className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500"
            >
              <option value={7}>Last 7 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 90 days</option>
            </select>
          </div>

          {/* Summary Cards */}
          {summary && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${summary.total_revenue?.toFixed(2) || '0.00'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Units Sold</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {summary.total_units || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Active Products</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {summary.active_products || 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 rounded-lg">
                    <DollarSign className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Avg Daily Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${summary.avg_daily_revenue?.toFixed(2) || '0.00'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Daily Sales */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Daily Sales</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {salesData.map((day) => (
                    <div key={day.date} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">
                          {new Date(day.date).toLocaleDateString()}
                        </p>
                        <p className="text-sm text-gray-600">
                          {day.total_units} units • {day.products_sold} products
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900">
                          ${day.total_revenue.toFixed(2)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Top Products */}
            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">Top Products</h2>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {productData.map((product) => (
                    <div key={product.id} className="border-b border-gray-100 pb-4 last:border-0">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-medium text-gray-900">{product.name}</h3>
                        <span className="font-semibold text-gray-900">
                          ${product.total_revenue?.toFixed(2) || '0.00'}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Package className="h-4 w-4 mr-1" />
                          {product.total_sold || 0} sold
                        </div>
                        <div className="flex items-center">
                          <Eye className="h-4 w-4 mr-1" />
                          {product.total_views || 0} views
                        </div>
                        <div className="flex items-center">
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          {product.total_cart_adds || 0} adds
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}