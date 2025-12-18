import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { supabase } from '@/lib/supabase'
import { ContactMessage } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // Validate required fields
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required' },
        { status: 400 }
      )
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      )
    }

    const contactData: ContactMessage = {
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
      status: 'unread'
    }

    const { data: savedData, error: dbError } = await supabase
      .from('contact_messages')
      .insert([contactData])
      .select()

    if (dbError) {
      console.error(' Database error:', dbError)
    
    } else {
      console.log('Contact message saved to database:', savedData)
    }

   const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `New Contact Message: ${subject || 'No Subject'}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Subject:</strong> ${subject || 'No subject'}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        ${savedData ? `<p><small> Saved to Database (ID: ${savedData[0]?.id})</small></p>` : ''}
      `,
    }

    await transporter.sendMail(mailOptions)
    console.log(' Email sent successfully')

    return NextResponse.json({
      success: true,
      message: 'Message sent and saved successfully',
      data: savedData?.[0] || null
    })

  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    )
  }
}
