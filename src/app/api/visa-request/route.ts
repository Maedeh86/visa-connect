import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { supabase } from '@/lib/supabase'
import { VisaRequest } from '@/lib/types'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      fullName,
      email,
      phone,
      passportNumber,
      nationality,
      destination,
      visaType,
      travelDate,
      returnDate,
      purpose,
      additionalInfo
    } = body

    // Validate required fields
    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email, and phone are required' },
        { status: 400 }
      )
    }

    // Supabase Database
    const visaData: VisaRequest = {
      full_name: fullName,
      email,
      phone,
      nationality: nationality || null,
      visa_type: visaType || null,
      destination_country: destination || null,
      travel_purpose: purpose || null,
      intended_travel_date: travelDate || null,
      additional_info: additionalInfo || null,
      status: 'pending'
    }

    const { data: savedData, error: dbError } = await supabase
      .from('visa_requests')
      .insert([visaData])
      .select()

    if (dbError) {
      console.error(' Database error:', dbError)
    } else {
      console.log('Visa request saved to database:', savedData)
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
      subject: `New Visa Request: ${visaType || 'Type not specified'}`,
      html: `
        <h2>New Visa Request Submission</h2>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Passport Number:</strong> ${passportNumber || 'Not provided'}</p>
        <p><strong>Nationality:</strong> ${nationality || 'Not provided'}</p>
        <p><strong>Destination:</strong> ${destination || 'Not provided'}</p>
        <p><strong>Visa Type:</strong> ${visaType || 'Not provided'}</p>
        <p><strong>Travel Date:</strong> ${travelDate || 'Not provided'}</p>
        <p><strong>Return Date:</strong> ${returnDate || 'Not provided'}</p>
        <p><strong>Purpose:</strong> ${purpose || 'Not provided'}</p>
        <p><strong>Additional Info:</strong> ${additionalInfo || 'None'}</p>
        ${savedData ? `<p><small>Saved to Database (ID: ${savedData[0]?.id})</small></p>` : ''}
      `,
    }

    await transporter.sendMail(mailOptions)
    console.log('Visa request email sent successfully')

    return NextResponse.json({
      success: true,
      message: 'Visa request submitted successfully',
      data: savedData?.[0] || null
    })

  } catch (error) {
    console.error(' Visa request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit visa request' },
      { status: 500 }
    )
  }
}