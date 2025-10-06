import nodemailer from 'nodemailer'

interface EmailConfig {
  host: string
  port: number
  secure: boolean
  auth: {
    user: string
    pass: string
  }
}

interface OrderEmailData {
  orderNumber: string
  customerName: string
  customerEmail: string
  totalAmount: number
  items: Array<{
    name: string
    quantity: number
    price: number
  }>
  shippingAddress: any
  status: string
}

class EmailService {
  private transporter: nodemailer.Transporter

  constructor() {
    const config: EmailConfig = {
      host: process.env.SMTP_HOST || 'localhost',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER || 'noreply@daynightsupplies.com',
        pass: process.env.SMTP_PASS || 'password'
      }
    }

    this.transporter = nodemailer.createTransporter(config)
  }

  async sendOrderConfirmation(orderData: OrderEmailData): Promise<boolean> {
    try {
      const itemsHtml = orderData.items.map(item => `
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${item.name}</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">$${item.price.toFixed(2)}</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">$${(item.quantity * item.price).toFixed(2)}</td>
        </tr>
      `).join('')

      const html = `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: #1f2937; color: white; padding: 20px; text-align: center;">
            <h1>Day & Night Inc.</h1>
            <h2>Order Confirmation</h2>
          </div>
          
          <div style="padding: 20px;">
            <p>Dear ${orderData.customerName},</p>
            <p>Thank you for your order! We've received your order and it's being processed.</p>
            
            <div style="background: #f9fafb; padding: 15px; margin: 20px 0; border-radius: 5px;">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> ${orderData.orderNumber}</p>
              <p><strong>Status:</strong> ${orderData.status}</p>
              <p><strong>Total:</strong> $${orderData.totalAmount.toFixed(2)}</p>
            </div>
            
            <h3>Items Ordered</h3>
            <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
              <thead>
                <tr style="background: #f3f4f6;">
                  <th style="padding: 10px; text-align: left; border-bottom: 2px solid #e5e7eb;">Product</th>
                  <th style="padding: 10px; text-align: center; border-bottom: 2px solid #e5e7eb;">Qty</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #e5e7eb;">Price</th>
                  <th style="padding: 10px; text-align: right; border-bottom: 2px solid #e5e7eb;">Total</th>
                </tr>
              </thead>
              <tbody>
                ${itemsHtml}
              </tbody>
            </table>
            
            <div style="background: #f9fafb; padding: 15px; margin: 20px 0; border-radius: 5px;">
              <h3>Shipping Address</h3>
              <p>
                ${orderData.shippingAddress?.address}<br>
                ${orderData.shippingAddress?.city}, ${orderData.shippingAddress?.state} ${orderData.shippingAddress?.zipCode}
              </p>
            </div>
            
            <p>We'll send you another email when your order ships.</p>
            <p>If you have any questions, please contact us at support@daynightsupplies.com or (516) 968-0205.</p>
            
            <p>Thank you for shopping with Day & Night Inc.!</p>
          </div>
          
          <div style="background: #f3f4f6; padding: 20px; text-align: center; color: #6b7280;">
            <p>Day & Night Inc. | Long Island, NY 11580 | (516) 968-0205</p>
          </div>
        </div>
      `

      await this.transporter.sendMail({
        from: `"Day & Night Inc." <${process.env.SMTP_USER || 'noreply@daynightsupplies.com'}>`,
        to: orderData.customerEmail,
        subject: `Order Confirmation - ${orderData.orderNumber}`,
        html
      })

      return true
    } catch (error) {
      console.error('Email send error:', error)
      return false
    }
  }

  async sendOrderStatusUpdate(orderData: OrderEmailData, trackingNumber?: string): Promise<boolean> {
    try {
      let statusMessage = ''
      let statusColor = '#6b7280'

      switch (orderData.status) {
        case 'processing':
          statusMessage = 'Your order is being processed and will ship soon.'
          statusColor = '#3b82f6'
          break
        case 'shipped':
          statusMessage = 'Your order has been shipped!'
          statusColor = '#8b5cf6'
          break
        case 'delivered':
          statusMessage = 'Your order has been delivered. Thank you for shopping with us!'
          statusColor = '#10b981'
          break
        case 'cancelled':
          statusMessage = 'Your order has been cancelled.'
          statusColor = '#ef4444'
          break
        default:
          statusMessage = `Your order status has been updated to: ${orderData.status}`
      }

      const html = `
        <div style="max-width: 600px; margin: 0 auto; font-family: Arial, sans-serif;">
          <div style="background: #1f2937; color: white; padding: 20px; text-align: center;">
            <h1>Day & Night Inc.</h1>
            <h2>Order Status Update</h2>
          </div>
          
          <div style="padding: 20px;">
            <p>Dear ${orderData.customerName},</p>
            
            <div style="background: ${statusColor}; color: white; padding: 15px; margin: 20px 0; border-radius: 5px; text-align: center;">
              <h3 style="margin: 0;">${statusMessage}</h3>
            </div>
            
            <div style="background: #f9fafb; padding: 15px; margin: 20px 0; border-radius: 5px;">
              <h3>Order Details</h3>
              <p><strong>Order Number:</strong> ${orderData.orderNumber}</p>
              <p><strong>Status:</strong> ${orderData.status.toUpperCase()}</p>
              <p><strong>Total:</strong> $${orderData.totalAmount.toFixed(2)}</p>
              ${trackingNumber ? `<p><strong>Tracking Number:</strong> ${trackingNumber}</p>` : ''}
            </div>
            
            <p>You can track your order status anytime by logging into your account on our website.</p>
            <p>If you have any questions, please contact us at support@daynightsupplies.com or (516) 968-0205.</p>
            
            <p>Thank you for shopping with Day & Night Inc.!</p>
          </div>
          
          <div style="background: #f3f4f6; padding: 20px; text-align: center; color: #6b7280;">
            <p>Day & Night Inc. | Long Island, NY 11580 | (516) 968-0205</p>
          </div>
        </div>
      `

      await this.transporter.sendMail({
        from: `"Day & Night Inc." <${process.env.SMTP_USER || 'noreply@daynightsupplies.com'}>`,
        to: orderData.customerEmail,
        subject: `Order Update - ${orderData.orderNumber} - ${orderData.status.toUpperCase()}`,
        html
      })

      return true
    } catch (error) {
      console.error('Email send error:', error)
      return false
    }
  }
}

export const emailService = new EmailService()