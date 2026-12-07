import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Bot, CalendarCheck, ShieldCheck, Stethoscope } from 'lucide-react'
import DoctorCard from '../../components/public/DoctorCard'
import ChatBot from '../../components/public/ChatBot'
import { useApi } from '../../lib/api'

const perks = [
  { icon: Stethoscope, title: 'Trusted doctors', text: 'Verified specialists across every field.' },
  { icon: CalendarCheck, title: 'Instant booking', text: 'See open slots and book in minutes.' },
  { icon: ShieldCheck, title: 'Secure & private', text: 'Your details stay protected.' },
]

export default function Home() {
  const [chatOpen, setChatOpen] = useState(false)
  const { data, error, loading } = useApi('/api/doctors')
  const doctors = data?.doctors ?? []

  return (
    <>
      <section className="bg-gradient-to-r from-blue-100 via-blue-50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
          <h1 className="max-w-md text-4xl font-extrabold leading-tight text-slate-900 md:text-5xl">Book Your Appointment</h1>
          <p className="mt-5 max-w-sm text-lg text-slate-700">Choose a doctor, select a service, and pick a convenient time.</p>
          <Link
            to="/doctors"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-600/20 hover:bg-blue-700"
          >
            Find a Doctor <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold">Our Doctors</h2>
          <Link to="/doctors" className="flex items-center gap-1 text-sm font-semibold text-blue-600">
            View All <ArrowRight size={16} />
          </Link>
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.slice(0, 4).map((d) => (
            <DoctorCard key={d.id} doctor={d} />
          ))}
        </div>
        {loading && <p className="mt-6 text-sm text-slate-500">Loading doctors…</p>}
        {error && <p className="mt-6 text-sm text-red-600">Could not load doctors. Please try again later.</p>}
        {!loading && !error && doctors.length === 0 && <p className="mt-6 text-sm text-slate-500">No doctors available yet.</p>}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <div className="grid items-center gap-6 rounded-3xl bg-blue-50 p-6 md:grid-cols-2 md:p-10">
          <div>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white">
              <Bot size={24} />
            </span>
            <h2 className="mt-4 text-3xl font-extrabold leading-tight">Your Virtual Healthcare Chatbot</h2>
            <p className="mt-3 text-slate-600">
              Describe your symptoms, get quick guidance and find the right doctor to book with.
            </p>
            {!chatOpen && (
              <button
                onClick={() => setChatOpen(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-700 px-8 py-3 font-semibold text-white hover:bg-blue-800"
              >
                Get Started <ArrowRight size={18} />
              </button>
            )}
          </div>
          {chatOpen ? (
            <ChatBot bookPath="/book" />
          ) : (
            <p className="hidden text-center text-sm text-slate-500 md:block">Press Get Started to chat with the assistant.</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="grid gap-4 md:grid-cols-3">
          {perks.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-2xl bg-white p-6 shadow-sm">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={22} />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-slate-500">{text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
