import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { sql } from '@vercel/postgres'

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    const body = await request.json()
    const { customer_name, customer_email, items, total_amount, shipping_address, billing_address, payment_method } = body

    // Create order
    const { rows: orderRows } = await sql`
      INSERT INTO orders (user_id, customer_name, customer_email, total_amount, status, shipping_address, billing_address, payment_method, payment_status)
      VALUES (${session?.user?.id || null}, ${customer_name}, ${customer_email}, ${total_amount}, 'pending', ${JSON.stringify(shipping_address)}, ${JSON.stringify(billing_address || shipping_address)}, ${payment_method || 'card'}, 'completed')
      RETURNING id, order_number
    `
    
    const order = orderRows[0]

    // Create order items
    for (const item of items) {
      await sql`
        INSERT INTO order_items (order_id, product_id, quantity, price)
        VALUES (${order.id}, ${item.id}, ${item.quantity}, ${item.price})
      `
    }

    // Log initial status
    await sql`
      INSERT INTO order_status_history (order_id, status, notes)
      VALUES (${order.id}, 'pending', 'Order created')
    `

    // Send confirmation email
    try {
      const { emailService } = await import('@/lib/email')
      await emailService.sendOrderConfirmation({
        orderNumber: order.order_number,
        customerName: customer_name,
        customerEmail: customer_email,
        totalAmount: total_amount,
        items: items.map((item: any) => ({
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        shippingAddress: shipping_address,
        status: 'pending'
      })
    } catch (emailError) {
      console.error('Email send failed:', emailError)
      // Don't fail the order if email fails
    }

    return NextResponse.json({ 
      success: true, 
      orderId: order.id,
      orderNumber: order.order_number,
      message: 'Order created successfully' 
    })
  } catch (error) {
    console.error('Order creation error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const { rows } = await sql`
      SELECT o.*, 
             COUNT(oi.id) as item_count,
             ARRAY_AGG(p.name) as product_names
      FROM orders o 
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      GROUP BY o.id
      ORDER BY o.created_at DESC 
      LIMIT 50
    `
    
    return NextResponse.json({ success: true, orders: rows })
  } catch (error) {
    console.error('Orders fetch error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}