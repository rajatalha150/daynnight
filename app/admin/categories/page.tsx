'use client'

import { useEffect, useState } from 'react'
import AdminLayout from '@/components/AdminLayout'
import { Plus, Edit, Trash2 } from 'lucide-react'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [editingCategory, setEditingCategory] = useState(null)

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const res = await fetch('/api/admin/categories')
      const data = await res.json()
      setCategories(data.categories || [])
    } catch (error) {
      console.error('Failed to fetch categories:', error)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const formData = new FormData(e.target as HTMLFormElement)
    
    const categoryData = {
      name: formData.get('name'),
      slug: formData.get('slug'),
      icon: formData.get('icon'),
      image_url: formData.get('image_url')
    }

    try {
      const method = editingCategory ? 'PUT' : 'POST'
      const body = editingCategory ? { ...categoryData, id: editingCategory.id } : categoryData
      
      const res = await fetch('/api/admin/categories', {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      })

      if (res.ok) {
        setShowModal(false)
        setEditingCategory(null)
        fetchCategories()
      }
    } catch (error) {
      console.error('Failed to save category:', error)
    }
  }

  const handleDelete = async (id: number) => {
    if (confirm('Are you sure you want to delete this category?')) {
      try {
        const res = await fetch(`/api/admin/categories?id=${id}`, { method: 'DELETE' })
        if (res.ok) {
          fetchCategories()
        }
      } catch (error) {
        console.error('Failed to delete category:', error)
      }
    }
  }

  return (
    <AdminLayout>
      <div>
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <button
            onClick={() => setShowModal(true)}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-4 w-4" />
            <span>Add Category</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category: any) => (
            <div key={category.id} className="bg-white rounded-lg shadow p-6">
              <img
                src={category.image_url}
                alt={category.name}
                className="w-full h-32 object-cover rounded mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-sm text-gray-600 mb-4">Slug: {category.slug}</p>
              <div className="flex space-x-2">
                <button
                  onClick={() => { setEditingCategory(category); setShowModal(true) }}
                  className="flex-1 bg-primary-500 text-white py-2 px-4 rounded hover:bg-primary-600"
                >
                  <Edit className="h-4 w-4 mx-auto" />
                </button>
                <button
                  onClick={() => handleDelete(category.id)}
                  className="flex-1 bg-red-500 text-white py-2 px-4 rounded hover:bg-red-600"
                >
                  <Trash2 className="h-4 w-4 mx-auto" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full p-6">
              <h2 className="text-lg font-semibold mb-4">
                {editingCategory ? 'Edit Category' : 'Add New Category'}
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  name="name"
                  placeholder="Category Name"
                  defaultValue={editingCategory?.name || ''}
                  className="w-full p-2 border rounded"
                  required
                />
                <input
                  name="slug"
                  placeholder="Slug (e.g., home-essentials)"
                  defaultValue={editingCategory?.slug || ''}
                  className="w-full p-2 border rounded"
                  required
                />
                <input
                  name="icon"
                  placeholder="Icon Name (e.g., Home)"
                  defaultValue={editingCategory?.icon || ''}
                  className="w-full p-2 border rounded"
                />
                <input
                  name="image_url"
                  placeholder="Image URL"
                  defaultValue={editingCategory?.image_url || ''}
                  className="w-full p-2 border rounded"
                />
                <div className="flex space-x-2">
                  <button type="submit" className="btn-primary flex-1">
                    {editingCategory ? 'Update' : 'Create'}
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowModal(false); setEditingCategory(null) }}
                    className="btn-secondary flex-1"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}