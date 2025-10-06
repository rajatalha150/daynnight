import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@vercel/postgres'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('q')
    const category = searchParams.get('category')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const inStock = searchParams.get('inStock')
    const sortBy = searchParams.get('sortBy') || 'name'
    const sortOrder = searchParams.get('sortOrder') || 'asc'
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    let whereConditions = ['p.in_stock = true']
    let queryParams: any[] = []
    let paramIndex = 1

    // Search query
    if (query && query.trim()) {
      whereConditions.push(`(
        to_tsvector('english', p.name) @@ plainto_tsquery('english', $${paramIndex}) OR
        to_tsvector('english', p.description) @@ plainto_tsquery('english', $${paramIndex}) OR
        p.tags && ARRAY[$${paramIndex}]::text[] OR
        p.name ILIKE $${paramIndex + 1} OR
        p.description ILIKE $${paramIndex + 1}
      )`)
      queryParams.push(query.trim(), `%${query.trim()}%`)
      paramIndex += 2
    }

    // Category filter
    if (category && category !== 'all') {
      whereConditions.push(`p.category_id = $${paramIndex}`)
      queryParams.push(parseInt(category))
      paramIndex++
    }

    // Price range filter
    if (minPrice) {
      whereConditions.push(`p.price >= $${paramIndex}`)
      queryParams.push(parseFloat(minPrice))
      paramIndex++
    }

    if (maxPrice) {
      whereConditions.push(`p.price <= $${paramIndex}`)
      queryParams.push(parseFloat(maxPrice))
      paramIndex++
    }

    // Stock filter
    if (inStock === 'true') {
      whereConditions.push(`p.stock_quantity > 0`)
    }

    // Build ORDER BY clause
    let orderByClause = 'p.name ASC'
    const validSortFields = ['name', 'price', 'rating', 'created_at', 'stock_quantity']
    const validSortOrders = ['asc', 'desc']
    
    if (validSortFields.includes(sortBy) && validSortOrders.includes(sortOrder.toLowerCase())) {
      orderByClause = `p.${sortBy} ${sortOrder.toUpperCase()}`
    }

    const whereClause = whereConditions.length > 0 ? `WHERE ${whereConditions.join(' AND ')}` : ''

    // Get products with search
    const searchQuery = `
      SELECT p.*, c.name as category_name,
             COUNT(*) OVER() as total_count
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      ${whereClause}
      ORDER BY ${orderByClause}
      LIMIT $${paramIndex} OFFSET $${paramIndex + 1}
    `

    queryParams.push(limit, offset)

    const { rows } = await sql.query(searchQuery, queryParams)

    const totalCount = rows.length > 0 ? parseInt(rows[0].total_count) : 0
    const products = rows.map(row => {
      const { total_count, ...product } = row
      return product
    })

    return NextResponse.json({
      success: true,
      products,
      pagination: {
        total: totalCount,
        limit,
        offset,
        hasMore: offset + limit < totalCount
      }
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { success: false, error: 'Search failed' },
      { status: 500 }
    )
  }
}