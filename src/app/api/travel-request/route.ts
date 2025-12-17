import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      phone,
      serviceType,
      destination,
      checkIn,
      checkOut,
      guests,
      pickupLocation,
      dropoffLocation,
      rentalStartDate,
      rentalEndDate,
      carType,
      pickupPoint,
      dropoffPoint,
      serviceDate,
      serviceTime,
      passengers,
      medicalService,
      hospitalName,
      appointmentDate,
      additionalInfo,
    } = body;

    // Basic validation
    if (!fullName || !email || !phone || !serviceType) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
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

    // Service-specific validation
    if (serviceType === 'hotel' && (!destination || !checkIn || !checkOut || !guests)) {
      return NextResponse.json(
        { error: 'Hotel booking requires destination, check-in, check-out dates, and number of guests' },
        { status: 400 }
      );
    }

    if (serviceType === 'car' && (!pickupLocation || !dropoffLocation || !rentalStartDate || !rentalEndDate || !carType)) {
      return NextResponse.json(
        { error: 'Car rental requires pickup/dropoff locations, dates, and car type' },
        { status: 400 }
      );
    }

    if (serviceType === 'vip' && (!pickupPoint || !dropoffPoint || !serviceDate || !serviceTime || !passengers)) {
      return NextResponse.json(
        { error: 'VIP service requires pickup/dropoff points, date, time, and number of passengers' },
        { status: 400 }
      );
    }

    if (serviceType === 'medical' && (!medicalService || !destination || !appointmentDate)) {
      return NextResponse.json(
        { error: 'Medical help requires service type, destination, and appointment date' },
        { status: 400 }
      );
    }

    // Log the travel request submission (for MVP)
    console.log('Travel Service Request:');
    console.log('Service Type:', serviceType);
    console.log('Full Name:', fullName);
    console.log('Email:', email);
    console.log('Phone:', phone);

    if (serviceType === 'hotel') {
      console.log('Destination:', destination);
      console.log('Check-in:', checkIn);
      console.log('Check-out:', checkOut);
      console.log('Guests:', guests);
    } else if (serviceType === 'car') {
      console.log('Pickup Location:', pickupLocation);
      console.log('Dropoff Location:', dropoffLocation);
      console.log('Start Date:', rentalStartDate);
      console.log('End Date:', rentalEndDate);
      console.log('Car Type:', carType);
    } else if (serviceType === 'vip') {
      console.log('Pickup Point:', pickupPoint);
      console.log('Dropoff Point:', dropoffPoint);
      console.log('Service Date:', serviceDate);
      console.log('Service Time:', serviceTime);
      console.log('Passengers:', passengers);
    } else if (serviceType === 'medical') {
      console.log('Medical Service:', medicalService);
      console.log('Destination:', destination);
      console.log('Hospital:', hospitalName);
      console.log('Appointment Date:', appointmentDate);
    }

    console.log('Additional Info:', additionalInfo);

    return NextResponse.json(
      {
        success: true,
        message: 'Travel request submitted successfully (MVP mode - not actually sent)',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error processing travel request:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
