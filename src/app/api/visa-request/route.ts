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
      destinationCountry,
      visaType,
      travelDate,
      returnDate,
      purpose,
      additionalInfo,
    } = body;

    // Validation
    if (
      !fullName ||
      !email ||
      !phone ||
      !passportNumber ||
      !nationality ||
      !destinationCountry ||
      !visaType ||
      !travelDate ||
      !returnDate ||
      !purpose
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

    // Date validation (travel date should be after today, return after travel)
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const travel = new Date(travelDate);
    const returnD = new Date(returnDate);

    if (travel < today) {
      return NextResponse.json(
        { error: 'Travel date must be in the future' },
        { status: 400 }
      );
    }

    if (returnD <= travel) {
      return NextResponse.json(
        { error: 'Return date must be after travel date' },
        { status: 400 }
      );
    }

    // Log the visa request submission (for MVP)
    console.log('Visa Request Submission:');
    console.log('Full Name:', fullName);
    console.log('Email:', email);
    console.log('Phone:', phone);
    console.log('Passport Number:', passportNumber);
    console.log('Nationality:', nationality);
    console.log('Destination:', destinationCountry);
    console.log('Visa Type:', visaType);
    console.log('Travel Date:', travelDate);
    console.log('Return Date:', returnDate);
    console.log('Purpose:', purpose);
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
      subject: `New Visa Request - ${destinationCountry} (${visaType})`,
      html: `
        <h2>New Visa Service Request</h2>
        <h3>Personal Information</h3>
        <p><strong>Name:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Passport:</strong> ${passportNumber}</p>
        <p><strong>Nationality:</strong> ${nationality}</p>

        <h3>Visa Details</h3>
        <p><strong>Destination:</strong> ${destinationCountry}</p>
        <p><strong>Visa Type:</strong> ${visaType}</p>
        <p><strong>Travel Date:</strong> ${travelDate}</p>
        <p><strong>Return Date:</strong> ${returnDate}</p>
        <p><strong>Purpose:</strong> ${purpose}</p>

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
        message: 'Visa request submitted successfully (MVP mode - not actually sent)',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing visa request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
