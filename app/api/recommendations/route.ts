import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const productId = searchParams.get('productId');
    const userId = searchParams.get('userId');

    if (productId) {
      // Get related products by category
      const { rows } = await sql`
        SELECT p.*, pi.image_url as main_image
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.sort_order = 0
        WHERE p.category_id = (SELECT category_id FROM products WHERE id = ${productId})
        AND p.id != ${productId}
        AND p.in_stock = true
        ORDER BY p.rating DESC, p.reviews_count DESC
        LIMIT 4
      `;
      return NextResponse.json({ recommendations: rows });
    }

    if (userId) {
      // Get recommendations based on recently viewed
      const { rows } = await sql`
        SELECT DISTINCT p.*, pi.image_url as main_image
        FROM products p
        LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.sort_order = 0
        WHERE p.category_id IN (
          SELECT DISTINCT pr.category_id 
          FROM recently_viewed rv
          JOIN products pr ON rv.product_id = pr.id
          WHERE rv.user_id = ${userId}
          LIMIT 3
        )
        AND p.in_stock = true
        ORDER BY p.rating DESC, p.reviews_count DESC
        LIMIT 6
      `;
      return NextResponse.json({ recommendations: rows });
    }

    // Default: popular products
    const { rows } = await sql`
      SELECT p.*, pi.image_url as main_image
      FROM products p
      LEFT JOIN product_images pi ON p.id = pi.product_id AND pi.sort_order = 0
      WHERE p.in_stock = true
      ORDER BY p.rating DESC, p.reviews_count DESC
      LIMIT 6
    `;

    return NextResponse.json({ recommendations: rows });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch recommendations' }, { status: 500 });
  }
}