import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      fullName,
      email,
      phone,
      passportNumber,
      nationality,
      embassy,
      appointmentType,
      preferredDate,
      documentsPrepared,
      additionalInfo
    } = body

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email, and phone are required' },
        { status: 400 }
      )
    }

    // Save to Database
    const { data: savedData, error: dbError } = await supabase
      .from('embassy_appointments')
      .insert([{
        full_name: fullName,
        email: email,
        phone: phone,
        passport_number: passportNumber || null,
        nationality: nationality || null,
        embassy_location: embassy || null,
        appointment_type: appointmentType || null,
        preferred_date: preferredDate || null,
        documents_ready: documentsPrepared === 'yes',
        additional_notes: additionalInfo || null,
        status: 'pending'
      }])
      .select()

    if (dbError) {
      console.error(' Database error:', dbError)
    } else {
      console.log(' Embassy appointment saved to database:', savedData)
    }

    // Send Email
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    })

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER,
      subject: `New Embassy Appointment: ${appointmentType || 'No type'}`,
      html: `
        <h2>New Embassy Appointment Request</h2>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Passport:</strong> ${passportNumber || 'Not provided'}</p>
        <p><strong>Nationality:</strong> ${nationality || 'Not provided'}</p>
        <p><strong>Embassy:</strong> ${embassy || 'Not provided'}</p>
        <p><strong>Appointment Type:</strong> ${appointmentType || 'Not provided'}</p>
        <p><strong>Preferred Date:</strong> ${preferredDate || 'Not provided'}</p>
        <p><strong>Documents Ready:</strong> ${documentsPrepared === 'yes' ? 'Yes' : 'No'}</p>
        <p><strong>Additional Info:</strong> ${additionalInfo || 'None'}</p>
        ${savedData ? `<p><small>Saved to Database (ID: ${savedData[0]?.id})</small></p>` : ''}
      `
    })

    console.log('Embassy appointment email sent successfully')

    return NextResponse.json({
      success: true,
      message: 'Embassy appointment submitted successfully',
      data: savedData?.[0] || null
    })

  } catch (error) {
    console.error('Embassy appointment error:', error)
    return NextResponse.json(
      { error: 'Failed to submit embassy appointment' },
      { status: 500 }
    )
  }
}
