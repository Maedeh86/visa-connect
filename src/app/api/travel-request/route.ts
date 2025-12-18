import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      serviceType,
      fullName,
      email,
      phone,
      medicalService,
      destination,
      hospital,
      appointmentDate,
      checkInDate,
      checkOutDate,
      numberOfGuests,
      hotelPreference,
      specialRequirements,
      budgetRange,
      additionalInfo
    } = body

    if (!fullName || !email || !phone) {
      return NextResponse.json(
        { error: 'Full name, email, and phone are required' },
        { status: 400 }
      )
    }

    //Save to Database
    const { data: savedData, error: dbError } = await supabase
      .from('travel_requests')
      .insert([{
        full_name: fullName,
        email: email,
        phone: phone,
        service_type: serviceType || null,
        destination: destination || null,
        check_in_date: checkInDate || appointmentDate || null,
        check_out_date: checkOutDate || null,
        number_of_guests: numberOfGuests || null,
        special_requirements: specialRequirements || additionalInfo || null,
        budget_range: budgetRange || null,
        status: 'pending'
      }])
      .select()

    if (dbError) {
      console.error(' Database error:', dbError)
    } else {
      console.log('Travel request saved to database:', savedData)
    }

    //Send Email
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
      subject: `New Travel Request: ${serviceType || 'No type'}`,
      html: `
        <h2>New Travel Service Request</h2>
        <p><strong>Service Type:</strong> ${serviceType || 'Not provided'}</p>
        <p><strong>Full Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        ${medicalService ? `<p><strong>Medical Service:</strong> ${medicalService}</p>` : ''}
        ${destination ? `<p><strong>Destination:</strong> ${destination}</p>` : ''}
        ${hospital ? `<p><strong>Hospital:</strong> ${hospital}</p>` : ''}
        ${appointmentDate ? `<p><strong>Appointment Date:</strong> ${appointmentDate}</p>` : ''}
        ${checkInDate ? `<p><strong>Check-in Date:</strong> ${checkInDate}</p>` : ''}
        ${checkOutDate ? `<p><strong>Check-out Date:</strong> ${checkOutDate}</p>` : ''}
        ${numberOfGuests ? `<p><strong>Number of Guests:</strong> ${numberOfGuests}</p>` : ''}
        ${hotelPreference ? `<p><strong>Hotel Preference:</strong> ${hotelPreference}</p>` : ''}
        ${budgetRange ? `<p><strong>Budget Range:</strong> ${budgetRange}</p>` : ''}
        ${additionalInfo ? `<p><strong>Additional Info:</strong> ${additionalInfo}</p>` : ''}
        ${savedData ? `<p><small>Saved to Database (ID: ${savedData[0]?.id})</small></p>` : ''}
      `
    })

    console.log('Travel request email sent successfully')

    return NextResponse.json({
      success: true,
      message: 'Travel request submitted successfully',
      data: savedData?.[0] || null
    })

  } catch (error) {
    console.error('Travel request error:', error)
    return NextResponse.json(
      { error: 'Failed to submit travel request' },
      { status: 500 }
    )
  }
}
