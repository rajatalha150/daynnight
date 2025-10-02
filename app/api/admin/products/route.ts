import { NextRequest, NextResponse } from 'next/server'
import { getProducts, createProduct, updateProduct, deleteProduct } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const categoryId = searchParams.get('categoryId')
  const limit = parseInt(searchParams.get('limit') || '50')

  const result = await getProducts(limit, categoryId ? parseInt(categoryId) : undefined)
  
  if (result.success) {
    return NextResponse.json({ products: result.products })
  } else {
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const result = await createProduct(body)
    
    if (result.success) {
      return NextResponse.json({ product: result.product })
    } else {
      return NextResponse.json({ error: 'Failed to create product' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...productData } = body
    const result = await updateProduct(id, productData)
    
    if (result.success) {
      return NextResponse.json({ product: result.product })
    } else {
      return NextResponse.json({ error: 'Failed to update product' }, { status: 500 })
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
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }
    
    const result = await deleteProduct(parseInt(id))
    
    if (result.success) {
      return NextResponse.json({ message: 'Product deleted successfully' })
    } else {
      return NextResponse.json({ error: 'Failed to delete product' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }
}