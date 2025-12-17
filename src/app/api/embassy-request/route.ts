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

    // Log the embassy appointment request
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
