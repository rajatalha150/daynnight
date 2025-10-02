import { NextRequest, NextResponse } from 'next/server'
import { getOrders, updateOrderStatus } from '@/lib/db'

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const limit = parseInt(searchParams.get('limit') || '50')

  const result = await getOrders(limit)
  
  if (result.success) {
    return NextResponse.json({ orders: result.orders })
  } else {
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 })
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, status } = body
    
    if (!id || !status) {
      return NextResponse.json({ error: 'Order ID and status required' }, { status: 400 })
    }
    
    const result = await updateOrderStatus(id, status)
    
    if (result.success) {
      return NextResponse.json({ order: result.order })
    } else {
      return NextResponse.json({ error: 'Failed to update order status' }, { status: 500 })
    }
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }
}