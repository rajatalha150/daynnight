import { NextRequest, NextResponse } from 'next/server';
import { sql } from '@vercel/postgres';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get('sessionId');
    const userId = searchParams.get('userId');

    if (sessionId) {
      // Get messages for specific chat
      const { rows } = await sql`
        SELECT cm.*, sc.user_id
        FROM chat_messages cm
        JOIN support_chats sc ON cm.chat_id = sc.id
        WHERE sc.session_id = ${sessionId}
        ORDER BY cm.created_at ASC
      `;
      return NextResponse.json({ messages: rows });
    }

    if (userId) {
      // Get user's active chats
      const { rows } = await sql`
        SELECT sc.*, COUNT(cm.id) as message_count
        FROM support_chats sc
        LEFT JOIN chat_messages cm ON sc.id = cm.chat_id
        WHERE sc.user_id = ${userId}
        GROUP BY sc.id
        ORDER BY sc.created_at DESC
      `;
      return NextResponse.json({ chats: rows });
    }

    // Get all active chats (admin view)
    const { rows } = await sql`
      SELECT sc.*, u.first_name, u.last_name, u.email,
             COUNT(cm.id) as message_count,
             MAX(cm.created_at) as last_message_at
      FROM support_chats sc
      LEFT JOIN users u ON sc.user_id = u.id
      LEFT JOIN chat_messages cm ON sc.id = cm.chat_id
      WHERE sc.status = 'active'
      GROUP BY sc.id, u.first_name, u.last_name, u.email
      ORDER BY last_message_at DESC NULLS LAST
    `;

    return NextResponse.json({ chats: rows });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch chats' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { action, userId, sessionId, message, senderType } = await request.json();

    if (action === 'create') {
      if (!userId) {
        return NextResponse.json({ error: 'User ID required' }, { status: 400 });
      }

      const newSessionId = `chat_${Date.now()}_${userId}`;
      
      const { rows } = await sql`
        INSERT INTO support_chats (user_id, session_id)
        VALUES (${userId}, ${newSessionId})
        RETURNING *
      `;

      return NextResponse.json({ success: true, chat: rows[0] });
    }

    if (action === 'message') {
      if (!sessionId || !message || !senderType) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      const { rows: chatRows } = await sql`
        SELECT id FROM support_chats WHERE session_id = ${sessionId}
      `;

      if (chatRows.length === 0) {
        return NextResponse.json({ error: 'Chat not found' }, { status: 404 });
      }

      const { rows } = await sql`
        INSERT INTO chat_messages (chat_id, sender_type, message)
        VALUES (${chatRows[0].id}, ${senderType}, ${message})
        RETURNING *
      `;

      return NextResponse.json({ success: true, message: rows[0] });
    }

    if (action === 'close') {
      if (!sessionId) {
        return NextResponse.json({ error: 'Session ID required' }, { status: 400 });
      }

      await sql`
        UPDATE support_chats 
        SET status = 'closed', closed_at = CURRENT_TIMESTAMP
        WHERE session_id = ${sessionId}
      `;

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process chat request' }, { status: 500 });
  }
}