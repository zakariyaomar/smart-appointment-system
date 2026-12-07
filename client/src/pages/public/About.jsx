import { Link } from 'react-router-dom'
import { aboutStats, aboutSteps } from '../../data/public'

export default function About() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">About MediBook</h1>
      <p className="mt-3 max-w-2xl text-slate-600">
        MediBook makes healthcare scheduling simple. Browse trusted doctors, choose the service you need and book a
        consultation at a time that works for you.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {aboutStats.map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-5 text-center shadow-sm">
            <p className="text-3xl font-bold text-blue-600">{s.value}</p>
            <p className="mt-1 text-sm text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold">How it works</h2>
      <ol className="mt-4 grid gap-4 md:grid-cols-4">
        {aboutSteps.map((s, i) => (
          <li key={s.title} className="rounded-2xl bg-white p-5 shadow-sm">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-sm font-semibold text-white">{i + 1}</span>
            <h3 className="mt-3 font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-slate-500">{s.text}</p>
          </li>
        ))}
      </ol>

      <Link to="/book" className="mt-10 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700">
        Book Appointment
      </Link>
    </section>
  )
}
