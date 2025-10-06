import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@vercel/postgres'

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const productId = params.id

    // Get product with category name
    const { rows: productRows } = await sql`
      SELECT p.*, c.name as category_name
      FROM products p
      LEFT JOIN categories c ON p.category_id = c.id
      WHERE p.id = ${productId}
    `

    if (productRows.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Product not found' },
        { status: 404 }
      )
    }

    const product = productRows[0]

    // Get product images
    const { rows: imageRows } = await sql`
      SELECT id, image_url, alt_text, sort_order
      FROM product_images
      WHERE product_id = ${productId}
      ORDER BY sort_order ASC
    `

    // Get product variants
    const { rows: variantRows } = await sql`
      SELECT id, name, value, price_modifier, stock_quantity, sku
      FROM product_variants
      WHERE product_id = ${productId}
      ORDER BY name, value
    `

    // If no images exist, create a default one from the main image_url
    const images = imageRows.length > 0 ? imageRows : [
      {
        id: 0,
        image_url: product.image_url,
        alt_text: product.name,
        sort_order: 0
      }
    ]

    const productWithDetails = {
      ...product,
      images,
      variants: variantRows
    }

    return NextResponse.json({
      success: true,
      product: productWithDetails
    })
  } catch (error) {
    console.error('Product fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}