import {
  LayoutDashboard,
  ClipboardList,
  CalendarPlus,
  CalendarClock,
  CalendarDays,
  Stethoscope,
  Briefcase,
  UserRound,
  CreditCard,
  ChartNoAxesCombined,
  MessageSquare,
  Settings,
  CircleHelp,
} from 'lucide-react'

export const roles = {
  admin: {
    label: 'Administrator',
    user: { name: 'Zakariya Omar', handle: '@zakariya', title: 'Manager' },
    main: [
      { path: '', label: 'Dashboard', icon: LayoutDashboard },
      { path: 'appointments', label: 'Appointments', icon: ClipboardList },
      { path: 'employees', label: 'Employees', icon: Stethoscope },
      { path: 'services', label: 'Services', icon: Briefcase },
    ],
    manage: [
      { path: 'customers', label: 'Customers', icon: UserRound },
      { path: 'payments', label: 'Payments', icon: CreditCard },
      { path: 'analytics', label: 'Analytics', icon: ChartNoAxesCombined },
    ],
  },
  employee: {
    label: 'Employee',
    user: { name: 'Dr. Amina Yusuf', handle: '@amina', title: 'Dentist' },
    main: [
      { path: '', label: 'Dashboard', icon: LayoutDashboard },
      { path: 'schedule', label: 'My Schedule', icon: CalendarDays },
      { path: 'availability', label: 'Availability', icon: CalendarClock },
    ],
    manage: [{ path: 'messages', label: 'Messages', icon: MessageSquare }],
  },
  customer: {
    label: 'Customer',
    user: { name: 'Zakariya Omar', handle: '@zakariya', title: 'Customer' },
    main: [
      { path: '', label: 'Dashboard', icon: LayoutDashboard },
      { path: 'book', label: 'Book Appointment', icon: CalendarPlus },
      { path: 'bookings', label: 'My Bookings', icon: ClipboardList },
    ],
    manage: [{ path: 'profile', label: 'My Profile', icon: UserRound }],
  },
}

export const footerNav = [
  { path: 'settings', label: 'Settings', icon: Settings },
  { path: 'help', label: 'Help Centre', icon: CircleHelp },
]

export const roleKeys = Object.keys(roles)
