import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    if (type === 'alerts') {
      const { rows } = await sql`
        SELECT p.id, p.name, p.stock_quantity, p.sku, ia.alert_type, ia.created_at
        FROM products p
        JOIN inventory_alerts ia ON p.id = ia.product_id
        WHERE ia.is_active = true
        ORDER BY ia.created_at DESC
      `;
      return NextResponse.json({ alerts: rows });
    }

    if (type === 'low-stock') {
      const { rows } = await sql`
        SELECT id, name, stock_quantity, sku
        FROM products
        WHERE stock_quantity <= 5
        ORDER BY stock_quantity ASC, name ASC
      `;
      return NextResponse.json({ products: rows });
    }

    // Default: all inventory
    const { rows } = await sql`
      SELECT id, name, stock_quantity, sku, price, in_stock
      FROM products
      ORDER BY name ASC
    `;

    return NextResponse.json({ products: rows });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch inventory' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { productId, stock_quantity } = await request.json();

    if (!productId || stock_quantity === undefined) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await sql`
      UPDATE products 
      SET stock_quantity = ${stock_quantity}, in_stock = ${stock_quantity > 0}
      WHERE id = ${productId}
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update inventory' }, { status: 500 });
  }
}