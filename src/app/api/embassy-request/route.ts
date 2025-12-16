import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      passportNumber,
      nationality,
      embassy,
      appointmentType,
      preferredDate,
      alternateDate,
      urgency,
      documentsPrepared,
      additionalInfo,
    } = body;

    // Validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !passportNumber ||
      !nationality ||
      !embassy ||
      !appointmentType ||
      !preferredDate ||
      !urgency ||
      !documentsPrepared
    ) {
      return NextResponse.json(
        { error: 'All required fields must be filled' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email address' },
        { status: 400 }
      );
    }

    // Date validation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const preferred = new Date(preferredDate);

    if (preferred < today) {
      return NextResponse.json(
        { error: 'Preferred date must be in the future' },
        { status: 400 }
      );
    }

    // Log the embassy appointment request (for MVP)
    console.log('Embassy Appointment Request:');
    console.log('Full Name:', fullName);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Passport Number:', passportNumber);
    console.log('Nationality:', nationality);
    console.log('Embassy:', embassy);
    console.log('Appointment Type:', appointmentType);
    console.log('Preferred Date:', preferredDate);
    console.log('Alternate Date:', alternateDate || 'Not provided');
    console.log('Urgency:', urgency);
    console.log('Documents Prepared:', documentsPrepared);
    console.log('Additional Info:', additionalInfo);

    /*
    TODO: Add email sending functionality here

    Example with Nodemailer:

    const nodemailer = require('nodemailer');

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASSWORD,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.CONTACT_EMAIL,
      subject: `New Embassy Appointment Request - ${embassy}`,
      html: `
        <h2>New Embassy Appointment Request</h2>

        <h3>Personal Information</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Passport:</strong> ${passportNumber}</p>
        <p><strong>Nationality:</strong> ${nationality}</p>

        <h3>Appointment Details</h3>
        <p><strong>Embassy:</strong> ${embassy}</p>
        <p><strong>Appointment Type:</strong> ${appointmentType}</p>
        <p><strong>Preferred Date:</strong> ${preferredDate}</p>
        <p><strong>Alternate Date:</strong> ${alternateDate || 'Not provided'}</p>
        <p><strong>Urgency:</strong> ${urgency}</p>
        <p><strong>Documents Ready:</strong> ${documentsPrepared}</p>

        <h3>Additional Information</h3>
        <p>${additionalInfo || 'None provided'}</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    */

    // For MVP: Return success without actually sending email
    return NextResponse.json(
      {
        success: true,
        message: 'Embassy appointment request submitted successfully (MVP mode - not actually sent)',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing embassy appointment request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
