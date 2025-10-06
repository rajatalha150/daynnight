import { NextRequest, NextResponse } from 'next/server'
import { getProducts, createTables, seedData } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const categoryId = searchParams.get('categoryId')
  const limit = parseInt(searchParams.get('limit') || '20')

  try {
    const result = await getProducts(limit, categoryId ? parseInt(categoryId) : undefined)
    if (result.success) {
      return NextResponse.json({ success: true, products: result.products })
    } else {
      return NextResponse.json({ success: false, error: 'Failed to fetch products' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST() {
  try {
    await createTables()
    await seedData()
    
    return NextResponse.json({ message: 'Database initialized successfully' })
  } catch (error) {
    return NextResponse.json({ error: 'Failed to initialize database' }, { status: 500 })
  }
}