import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { sql } from '@vercel/postgres'

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const orderId = params.id
    const { status, notes, trackingNumber } = await request.json()

    if (!status) {
      return NextResponse.json({ error: 'Status is required' }, { status: 400 })
    }

    // Get current order details
    const { rows: orderRows } = await sql`
      SELECT o.*, oi.product_id, oi.quantity, oi.price, p.name as product_name
      FROM orders o
      LEFT JOIN order_items oi ON o.id = oi.order_id
      LEFT JOIN products p ON oi.product_id = p.id
      WHERE o.id = ${orderId}
    `

    if (orderRows.length === 0) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    const order = orderRows[0]

    // Update order status
    const updateFields = ['status = $1', 'updated_at = CURRENT_TIMESTAMP']
    const updateValues = [status]
    let paramIndex = 2

    if (trackingNumber) {
      updateFields.push(`tracking_number = $${paramIndex}`)
      updateValues.push(trackingNumber)
      paramIndex++
    }

    if (notes) {
      updateFields.push(`notes = $${paramIndex}`)
      updateValues.push(notes)
      paramIndex++
    }

    updateValues.push(orderId)

    await sql.query(`
      UPDATE orders 
      SET ${updateFields.join(', ')}
      WHERE id = $${paramIndex}
    `, updateValues)

    // Log status change
    await sql`
      INSERT INTO order_status_history (order_id, status, notes, created_by)
      VALUES (${orderId}, ${status}, ${notes || `Status updated to ${status}`}, ${session.user.id})
    `

    // Send status update email
    try {
      const { emailService } = await import('@/lib/email')
      
      const items = orderRows.map(row => ({
        name: row.product_name,
        quantity: row.quantity,
        price: row.price
      }))

      await emailService.sendOrderStatusUpdate({
        orderNumber: order.order_number,
        customerName: order.customer_name,
        customerEmail: order.customer_email,
        totalAmount: parseFloat(order.total_amount),
        items,
        shippingAddress: order.shipping_address,
        status
      }, trackingNumber)
    } catch (emailError) {
      console.error('Email send failed:', emailError)
      // Don't fail the status update if email fails
    }

    return NextResponse.json({
      success: true,
      message: 'Order status updated successfully'
    })
  } catch (error) {
    console.error('Order status update error:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update order status' },
      { status: 500 }
    )
  }
}