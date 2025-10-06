import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { sql } from '@vercel/postgres'

export async function GET() {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { rows } = await sql`
      SELECT o.id, o.total_amount, o.status, o.created_at, o.shipping_address,
             COUNT(oi.id) as item_count,
             ARRAY_AGG(
               JSON_BUILD_OBJECT(
                 'product_name', p.name,
                 'quantity', oi.quantity,
                 'price', oi.price,
                 'image_url', p.image_url
               )
             ) as items
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE o.user_id = ${session.user.id}
      GROUP BY o.id, o.total_amount, o.status, o.created_at, o.shipping_address
      ORDER BY o.created_at DESC
    `

    return NextResponse.json({ success: true, orders: rows })
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}