import { NextRequest, NextResponse } from 'next/server'
import { sql } from '@vercel/postgres'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const orderNumber = searchParams.get('orderNumber')
    const email = searchParams.get('email')

    if (!orderNumber || !email) {
      return NextResponse.json(
        { error: 'Order number and email are required' },
        { status: 400 }
      )
    }

    // Get order details with status history
    const { rows: orderRows } = await sql`
      SELECT o.*, 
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
      WHERE o.order_number = ${orderNumber} 
        AND o.customer_email = ${email}
      GROUP BY o.id
    `

    if (orderRows.length === 0) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      )
    }

    const order = orderRows[0]

    // Get status history
    const { rows: statusHistory } = await sql`
      SELECT status, notes, created_at
      FROM order_status_history
      WHERE order_id = ${order.id}
      ORDER BY created_at ASC
    `

    return NextResponse.json({
      success: true,
      order: {
        ...order,
        shipping_address: typeof order.shipping_address === 'string' 
          ? JSON.parse(order.shipping_address) 
          : order.shipping_address,
        statusHistory
      }
    })
  } catch (error) {
    console.error('Order tracking error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to track order' },
      { status: 500 }
    )
  }
}