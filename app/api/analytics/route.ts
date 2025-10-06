import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const days = parseInt(searchParams.get('days') || '7');

    if (type === 'sales') {
      const { rows } = await sql`
        SELECT 
          sa.date,
          SUM(sa.units_sold) as total_units,
          SUM(sa.revenue) as total_revenue,
          COUNT(DISTINCT sa.product_id) as products_sold
        FROM sales_analytics sa
        WHERE sa.date >= CURRENT_DATE - INTERVAL '${days} days'
        GROUP BY sa.date
        ORDER BY sa.date DESC
      `;
      return NextResponse.json({ sales: rows });
    }

    if (type === 'products') {
      const { rows } = await sql`
        SELECT 
          p.id,
          p.name,
          SUM(sa.units_sold) as total_sold,
          SUM(sa.revenue) as total_revenue,
          SUM(sa.views) as total_views,
          SUM(sa.cart_adds) as total_cart_adds
        FROM products p
        LEFT JOIN sales_analytics sa ON p.id = sa.product_id
        WHERE sa.date >= CURRENT_DATE - INTERVAL '${days} days'
        GROUP BY p.id, p.name
        ORDER BY total_revenue DESC NULLS LAST
        LIMIT 10
      `;
      return NextResponse.json({ products: rows });
    }

    if (type === 'summary') {
      const { rows } = await sql`
        SELECT 
          SUM(sa.units_sold) as total_units,
          SUM(sa.revenue) as total_revenue,
          COUNT(DISTINCT sa.product_id) as active_products,
          AVG(sa.revenue) as avg_daily_revenue
        FROM sales_analytics sa
        WHERE sa.date >= CURRENT_DATE - INTERVAL '${days} days'
      `;
      return NextResponse.json({ summary: rows[0] });
    }

    return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { productId, action } = await request.json();

    if (!productId || !action) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const updateField = action === 'view' ? 'views' : 'cart_adds';

    await sql`
      INSERT INTO sales_analytics (product_id, date, ${updateField})
      VALUES (${productId}, CURRENT_DATE, 1)
      ON CONFLICT (product_id, date)
      DO UPDATE SET ${updateField} = sales_analytics.${updateField} + 1
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to track analytics' }, { status: 500 });
  }
}