import { NextRequest, NextResponse } from 'next/server'
import { getCategories, createCategory, updateCategory, deleteCategory } from '@/lib/db'

export async function GET() {
  const result = await getCategories()
  
  if (result.success) {
    return NextResponse.json({ categories: result.categories })
  } else {
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = await createCategory(body)
    
    if (result.success) {
      return NextResponse.json({ category: result.category })
    } else {
      return NextResponse.json({ error: 'Failed to create category' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...categoryData } = body
    const result = await updateCategory(id, categoryData)
    
    if (result.success) {
      return NextResponse.json({ category: result.category })
    } else {
      return NextResponse.json({ error: 'Failed to update category' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')
    
    if (!id) {
      return NextResponse.json({ error: 'Category ID required' }, { status: 400 })
    }
    
    const result = await deleteCategory(parseInt(id))
    
    if (result.success) {
      return NextResponse.json({ message: 'Category deleted successfully' })
    } else {
      return NextResponse.json({ error: 'Failed to delete category' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}