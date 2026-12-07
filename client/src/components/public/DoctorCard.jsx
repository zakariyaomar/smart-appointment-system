import { Link } from 'react-router-dom'

const tones = [
  'bg-blue-100 text-blue-700',
  'bg-pink-100 text-pink-700',
  'bg-emerald-100 text-emerald-700',
  'bg-violet-100 text-violet-700',
  'bg-amber-100 text-amber-700',
  'bg-cyan-100 text-cyan-700',
]

const initials = (name) =>
  name
    .replace('Dr. ', '')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .slice(0, 2)

const toneFor = (id) => tones[[...id].reduce((sum, c) => sum + c.charCodeAt(0), 0) % tones.length]

export default function DoctorCard({ doctor, bookPath = '/book' }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition hover:shadow-md">
      <span className={`mx-auto grid h-20 w-20 place-items-center rounded-full text-2xl font-semibold ${toneFor(doctor.id)}`}>
        {initials(doctor.name)}
      </span>
      <h3 className="mt-4 font-semibold">{doctor.name}</h3>
      <p className="text-sm text-slate-500">{doctor.title ?? 'Doctor'}</p>
      <Link
        to={bookPath}
        className="mt-4 block rounded-xl bg-blue-600 py-2 text-sm font-semibold text-white hover:bg-blue-700"
      >
        Book Now
      </Link>
    </div>
  )
}
