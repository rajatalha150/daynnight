import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function POST(request: NextRequest) {
  try {
    const { userId, productId } = await request.json();

    if (!userId || !productId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    await sql`
      INSERT INTO recently_viewed (user_id, product_id)
      VALUES (${userId}, ${productId})
      ON CONFLICT (user_id, product_id) 
      DO UPDATE SET viewed_at = CURRENT_TIMESTAMP
    `;

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to track view' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json({ error: 'User ID required' }, { status: 400 });
    }

    const { rows } = await sql`
      SELECT p.*, pi.image_url as main_image, rv.viewed_at
      FROM recently_viewed rv
      JOIN products p ON rv.product_id = p.id
      LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.sort_order = 0
      WHERE rv.user_id = ${userId}
      ORDER BY rv.viewed_at DESC
      LIMIT 10
    `;

    return NextResponse.json({ products: rows });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch recently viewed' }, { status: 500 });
  }
}