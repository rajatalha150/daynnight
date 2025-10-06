import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { sql } from '@vercel/postgres'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { rows } = await sql`
      SELECT w.id, w.created_at, p.id as product_id, p.name, p.price, p.image_url, p.rating, p.reviews_count
      FROM wishlist w
      JOIN products p ON w.product_id = p.id
      WHERE w.user_id = ${session.user.id}
      ORDER BY w.created_at DESC
    `

    return NextResponse.json({ success: true, items: rows })
  } catch (error) {
    console.error('Wishlist fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch wishlist' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { productId } = await request.json()

    if (!productId) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    // Check if already in wishlist
    const { rows: existing } = await sql`
      SELECT id FROM wishlist WHERE user_id = ${session.user.id} AND product_id = ${productId}
    `

    if (existing.length > 0) {
      return NextResponse.json({ error: 'Already in wishlist' }, { status: 409 })
    }

    // Add to wishlist
    await sql`
      INSERT INTO wishlist (user_id, product_id)
      VALUES (${session.user.id}, ${productId})
    `

    return NextResponse.json({ success: true, message: 'Added to wishlist' })
  } catch (error) {
    console.error('Wishlist add error:', error)
    return NextResponse.json({ error: 'Failed to add to wishlist' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const productId = searchParams.get('productId')

    if (!productId) {
      return NextResponse.json({ error: 'Product ID required' }, { status: 400 })
    }

    await sql`
      DELETE FROM wishlist 
      WHERE user_id = ${session.user.id} AND product_id = ${productId}
    `

    return NextResponse.json({ success: true, message: 'Removed from wishlist' })
  } catch (error) {
    console.error('Wishlist remove error:', error)
    return NextResponse.json({ error: 'Failed to remove from wishlist' }, { status: 500 })
  }
}