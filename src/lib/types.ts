export interface VisaRequest {
  id?: string
  created_at?: string
  full_name: string
  email: string
  phone: string
  nationality?: string
  visa_type?: string
  destination_country?: string
  travel_purpose?: string
  intended_travel_date?: string
  additional_info?: string
  status?: string
}

export interface TravelRequest {
  id?: string
  created_at?: string
  full_name: string
  email: string
  phone: string
  service_type?: string
  destination?: string
  check_in_date?: string
  check_out_date?: string
  number_of_guests?: number
  special_requirements?: string
  budget_range?: string
  status?: string
}

export interface EmbassyAppointment {
  id?: string
  created_at?: string
  full_name: string
  email: string
  phone: string
  passport_number?: string
  embassy_location?: string
  appointment_type?: string
  preferred_date?: string
  preferred_time?: string
  documents_ready?: boolean
  additional_notes?: string
  status?: string
}

export interface ContactMessage {
  id?: string
  created_at?: string
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  status?: string
}
