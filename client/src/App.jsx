import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ComingSoon from './pages/ComingSoon'
import Appointments from './pages/Appointments'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminEmployees from './pages/admin/AdminEmployees'
import AdminServices from './pages/admin/AdminServices'
import AdminCustomers from './pages/admin/AdminCustomers'
import AdminPayments from './pages/admin/AdminPayments'
import AdminAnalytics from './pages/admin/AdminAnalytics'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import Availability from './pages/employee/Availability'
import CustomerDashboard from './pages/customer/CustomerDashboard'
import BookAppointment from './pages/customer/BookAppointment'
import MyBookings from './pages/customer/MyBookings'
import CustomerLayout from './components/customer/CustomerLayout'
import PaymentHistory from './pages/customer/PaymentHistory'
import Notifications from './pages/customer/Notifications'
import Assistant from './pages/customer/Assistant'
import CustomerSettings from './pages/customer/Settings'

import PublicLayout from './components/public/PublicLayout'
import Home from './pages/public/Home'
import Doctors from './pages/public/Doctors'
import Services from './pages/public/Services'
import About from './pages/public/About'
import AuthForm from './pages/public/AuthForm'
import Book from './pages/public/Book'
import RequireRole from './components/RequireRole'

const soon = (title) => <ComingSoon title={title} />

const shared = [
  <Route key="settings" path="settings" element={soon('Settings')} />,
  <Route key="help" path="help" element={soon('Help Centre')} />,
]

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<Home />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="services" element={<Services />} />
        <Route path="about" element={<About />} />
        <Route path="login" element={<AuthForm mode="login" />} />
        <Route path="signup" element={<AuthForm mode="signup" />} />
        <Route path="book" element={<Book />} />
      </Route>

      <Route path="admin" element={<RequireRole roles={['ADMIN']}><Layout role="admin" /></RequireRole>}>
        <Route index element={<AdminDashboard />} />
        <Route path="appointments" element={<Appointments />} />
        <Route path="employees" element={<AdminEmployees />} />
        <Route path="services" element={<AdminServices />} />
        <Route path="customers" element={<AdminCustomers />} />
        <Route path="payments" element={<AdminPayments />} />
        <Route path="analytics" element={<AdminAnalytics />} />
        {shared}
      </Route>

      <Route path="employee" element={<RequireRole roles={['EMPLOYEE']}><Layout role="employee" /></RequireRole>}>
        <Route index element={<EmployeeDashboard />} />
        <Route path="schedule" element={<Appointments title="My Schedule" showStaffList={false} />} />
        <Route path="availability" element={<Availability />} />
        <Route path="messages" element={soon('Messages')} />
        {shared}
      </Route>

      <Route path="customer" element={<RequireRole roles={['CUSTOMER']}><CustomerLayout /></RequireRole>}>
        <Route index element={<CustomerDashboard />} />
        <Route path="book" element={<BookAppointment />} />
        <Route path="assistant" element={<Assistant />} />
        <Route path="bookings" element={<MyBookings />} />
        <Route path="payments" element={<PaymentHistory />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<CustomerSettings />} />
        <Route path="profile" element={soon('My Profile')} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
