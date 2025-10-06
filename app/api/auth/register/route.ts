import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { sql } from '@vercel/postgres'

export async function POST(request: NextRequest) {
  try {
    const { email, password, firstName, lastName, phone, address, city, state, zipCode } = await request.json()

    if (!email || !password || !firstName || !lastName) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if user already exists
    const { rows: existingUsers } = await sql`
      SELECT id FROM users WHERE email = ${email}
    `

    if (existingUsers.length > 0) {
      return NextResponse.json(
        { error: 'User already exists' },
        { status: 409 }
      )
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 12)

    // Create user
    const { rows } = await sql`
      INSERT INTO users (email, password_hash, first_name, last_name, phone, address, city, state, zip_code)
      VALUES (${email}, ${passwordHash}, ${firstName}, ${lastName}, ${phone || null}, ${address || null}, ${city || null}, ${state || null}, ${zipCode || null})
      RETURNING id, email, first_name, last_name
    `

    const user = rows[0]

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: `${user.first_name} ${user.last_name}`
      }
    })
  } catch (error) {
    console.error('Registration error:', error)
    return NextResponse.json(
      { error: 'Registration failed' },
      { status: 500 }
    )
  }
}