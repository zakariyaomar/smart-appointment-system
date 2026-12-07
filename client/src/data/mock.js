export const user = { name: 'Zakariya Omar', handle: '@zakariya', role: 'Manager' }

export const services = [
  { id: 's1', name: 'General Consultation', durationMinutes: 30, priceCents: 5000, depositCents: 1000 },
  { id: 's2', name: 'Dental Cleaning', durationMinutes: 45, priceCents: 8000, depositCents: 2000 },
  { id: 's3', name: 'Haircut & Styling', durationMinutes: 60, priceCents: 4500, depositCents: 1000 },
]

export const specialists = [
  { id: 'e1', name: 'Dr. Emily Johnson', title: 'Pediatrician', serviceIds: ['s1'] },
  { id: 'e2', name: 'Dr. Amina Yusuf', title: 'Dentist', serviceIds: ['s1', 's2'] },
  { id: 'e3', name: 'Michael Lee', title: 'Senior Stylist', serviceIds: ['s3'] },
]

// inDays is relative to today so the demo always shows upcoming and past bookings
export const customerBookings = [
  { id: 'b1', service: 'Dental Cleaning', with: 'Dr. Amina Yusuf', inDays: 2, time: '10:00', status: 'CONFIRMED' },
  { id: 'b2', service: 'General Consultation', with: 'Dr. Emily Johnson', inDays: 9, time: '14:30', status: 'PENDING' },
  { id: 'b3', service: 'Haircut & Styling', with: 'Michael Lee', inDays: -12, time: '11:00', status: 'COMPLETED' },
  { id: 'b4', service: 'General Consultation', with: 'Dr. Emily Johnson', inDays: -30, time: '09:30', status: 'COMPLETED' },
  { id: 'b5', service: 'Dental Cleaning', with: 'Dr. Amina Yusuf', inDays: -45, time: '16:00', status: 'CANCELLED' },
]

export const todaySchedule = [
  { id: 't1', time: '09:00', customer: 'John Deo', service: 'General Consultation', status: 'CONFIRMED' },
  { id: 't2', time: '10:30', customer: 'Aisha Mohamed', service: 'Dental Cleaning', status: 'CONFIRMED' },
  { id: 't3', time: '13:00', customer: 'Jens Brincker', service: 'General Consultation', status: 'PENDING' },
  { id: 't4', time: '15:30', customer: 'Fatuma Ali', service: 'Dental Cleaning', status: 'CONFIRMED' },
]

export const adminAlerts = [
  { id: 'a1', text: '3 payments are pending confirmation', tone: 'amber' },
  { id: 'a2', text: '2 employees have time off next week', tone: 'blue' },
]

export const stats = [
  { label: 'New Customers', value: 129, icon: 'user', color: '#8bc53f', bars: [3, 5, 4, 7, 6, 9, 8, 11] },
  { label: 'Appointments', value: 650, icon: 'calendar', color: '#7c5cd6', bars: [5, 4, 7, 6, 9, 8, 10, 12] },
  { label: 'Earning', value: 201, icon: 'wallet', color: '#3b82f6', bars: [4, 6, 5, 8, 7, 9, 10, 12] },
  { label: 'Operations', value: 54, icon: 'scissors', color: '#f97316', bars: [3, 4, 4, 6, 5, 8, 7, 10] },
]

export const serviceMix = [
  { label: 'Consultation', value: 22, color: '#f97316' },
  { label: 'Dental', value: 20, color: '#8bc53f' },
  { label: 'Styling', value: 15, color: '#3b82f6' },
  { label: 'Therapy', value: 18, color: '#7c5cd6' },
]

export const insights = [
  'Booking demand is high today: 150 appointments, 85% of slots filled, and 12 walk-ins.',
  'Tuesday and Thursday mornings are underbooked. Consider offering a 10% off-peak discount.',
  'Dental Cleaning is your most popular service this week, up 18% on last week.',
]

export const adminPayments = [
  { id: 'p1', customer: 'John Deo', service: 'General Consultation', inDays: 0, amountCents: 5000, method: 'Card', status: 'PAID' },
  { id: 'p2', customer: 'Aisha Mohamed', service: 'Dental Cleaning', inDays: -1, amountCents: 8000, method: 'M-Pesa', status: 'PAID' },
  { id: 'p3', customer: 'Jens Brincker', service: 'General Consultation', inDays: -2, amountCents: 1000, method: 'Card', status: 'PENDING' },
  { id: 'p4', customer: 'Fatuma Ali', service: 'Dental Cleaning', inDays: -3, amountCents: 2000, method: 'M-Pesa', status: 'PENDING' },
  { id: 'p5', customer: 'Michael Brown', service: 'Haircut & Styling', inDays: -5, amountCents: 4500, method: 'Card', status: 'PAID' },
  { id: 'p6', customer: 'Sara Hussein', service: 'Dental Cleaning', inDays: -8, amountCents: 8000, method: 'Card', status: 'REFUNDED' },
  { id: 'p7', customer: 'Omar Farah', service: 'General Consultation', inDays: -9, amountCents: 5000, method: 'M-Pesa', status: 'FAILED' },
]

export const monthlyRevenue = [
  { label: 'Jan', value: 3200 },
  { label: 'Feb', value: 4100 },
  { label: 'Mar', value: 3800 },
  { label: 'Apr', value: 5200 },
  { label: 'May', value: 4900 },
  { label: 'Jun', value: 6100 },
]

export const busiestDays = [
  { label: 'Mon', value: 42 },
  { label: 'Tue', value: 28 },
  { label: 'Wed', value: 51 },
  { label: 'Thu', value: 31 },
  { label: 'Fri', value: 47 },
  { label: 'Sat', value: 36 },
]

export const topSpecialists = [
  { name: 'Dr. Amina Yusuf', bookings: 86, rating: 4.9 },
  { name: 'Dr. Emily Johnson', bookings: 74, rating: 4.7 },
  { name: 'Dr. Michael Lee', bookings: 58, rating: 4.8 },
]

export const operations = [
  { name: 'John Deo', date: '12-08-2026', duration: '3 hours', followUp: '12-09-2026' },
  { name: 'Jens Brincker', date: '14-08-2026', duration: '2 hours', followUp: '14-09-2026' },
  { name: 'Aisha Mohamed', date: '16-08-2026', duration: '1 hour', followUp: '16-09-2026' },
]

export const staff = [
  { name: 'Dr. Emily Johnson', specialty: 'Pediatrician', time: '10:00 - 11:00' },
  { name: 'Dr. Michael Lee', specialty: 'Dermatologist', time: '11:00 - 12:00' },
  { name: 'Dr. Amina Yusuf', specialty: 'Dentist', time: '13:00 - 14:00' },
]

// day: 0 = Monday ... 6 = Sunday, hours are 24h decimals
export const initialEvents = [
  { id: 1, title: 'Check Health', day: 0, start: 9, end: 10, color: 'purple' },
  { id: 2, title: 'Check-Up Kid', day: 2, start: 8, end: 9, color: 'yellow' },
  { id: 3, title: 'Heart Check-Up', day: 2, start: 9, end: 11, color: 'green' },
  { id: 4, title: 'Body Condition', day: 1, start: 10, end: 11, color: 'green' },
  { id: 5, title: 'Check Your Teeth', day: 2, start: 11, end: 12, color: 'red' },
  { id: 6, title: 'Physical Control Health', day: 3, start: 9, end: 11, color: 'solid' },
  { id: 7, title: 'Check-Up', day: 5, start: 8, end: 9.5, color: 'blue' },
  { id: 8, title: 'Check-Up Kid', day: 1, start: 13, end: 14, color: 'green' },
  { id: 9, title: 'Check-Up', day: 4, start: 13, end: 14, color: 'purple' },
]
