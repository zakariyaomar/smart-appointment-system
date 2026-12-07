import { useState } from 'react'
import { Check } from 'lucide-react'
import { services, specialists } from '../../data/mock'
import { bookingDate, formatDate, money } from '../../lib/format'

const steps = ['Service', 'Specialist', 'Date & time', 'Confirm']

function buildSlots() {
  const slots = []
  for (let h = 9; h < 17; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`, `${String(h).padStart(2, '0')}:30`)
  }
  return slots
}

// Deterministic fake availability until slots come from the API
function isTaken(specialistId, dayOffset, slot) {
  const seed = [...`${specialistId}${dayOffset}${slot}`].reduce((s, c) => s + c.charCodeAt(0), 0)
  return seed % 4 === 0
}

const option = (active) =>
  `rounded-2xl border p-4 text-left transition ${
    active ? 'border-lime-brand bg-lime-soft' : 'border-gray-200 hover:border-lime-brand'
  }`

export default function BookAppointment() {
  const [today] = useState(() => new Date())
  const [step, setStep] = useState(0)
  const [serviceId, setServiceId] = useState(null)
  const [specialistId, setSpecialistId] = useState(null)
  const [dayOffset, setDayOffset] = useState(1)
  const [slot, setSlot] = useState(null)
  const [booked, setBooked] = useState(false)

  const service = services.find((s) => s.id === serviceId)
  const specialist = specialists.find((s) => s.id === specialistId)
  const date = bookingDate(today, dayOffset)
  const options = specialists.filter((s) => s.serviceIds.includes(serviceId))
  const canContinue = [serviceId, specialistId, slot, true][step]

  const reset = () => {
    setStep(0)
    setServiceId(null)
    setSpecialistId(null)
    setSlot(null)
    setBooked(false)
  }

  if (booked) {
    return (
      <div className="grid place-items-center rounded-3xl bg-white p-12 text-center">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-lime-brand text-forest-900">
          <Check size={32} />
        </span>
        <h1 className="mt-4 text-2xl font-semibold">Booking requested</h1>
        <p className="mt-2 text-gray-500">
          {service.name} with {specialist.name} on {formatDate(date)} at {slot}.
        </p>
        <button onClick={reset} className="mt-6 rounded-full bg-lime-brand px-6 py-3 font-semibold text-forest-900">
          Book another
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold text-forest-800">Book an appointment</h1>

      <ol className="flex flex-wrap gap-2">
        {steps.map((label, i) => (
          <li
            key={label}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm ${
              i === step ? 'bg-lime-brand font-semibold text-forest-900' : i < step ? 'bg-lime-soft' : 'bg-white text-gray-500'
            }`}
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white/70 text-xs">{i < step ? <Check size={12} /> : i + 1}</span>
            {label}
          </li>
        ))}
      </ol>

      <section className="rounded-3xl bg-white p-6">
        {step === 0 && (
          <div className="grid gap-3 md:grid-cols-3">
            {services.map((s) => (
              <button
                key={s.id}
                onClick={() => {
                  setServiceId(s.id)
                  setSpecialistId(null)
                }}
                className={option(serviceId === s.id)}
              >
                <p className="font-semibold">{s.name}</p>
                <p className="mt-1 text-sm text-gray-500">{s.durationMinutes} min</p>
                <p className="mt-3 text-lg font-semibold">{money(s.priceCents)}</p>
                <p className="text-xs text-gray-500">Deposit {money(s.depositCents)}</p>
              </button>
            ))}
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-3 md:grid-cols-3">
            {options.map((s) => (
              <button key={s.id} onClick={() => setSpecialistId(s.id)} className={option(specialistId === s.id)}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-lime-soft font-semibold">{s.name.replace('Dr. ', '')[0]}</span>
                <p className="mt-3 font-semibold">{s.name}</p>
                <p className="text-sm text-gray-500">{s.title}</p>
              </button>
            ))}
          </div>
        )}

        {step === 2 && (
          <div>
            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => {
                const d = bookingDate(today, n)
                return (
                  <button
                    key={n}
                    onClick={() => {
                      setDayOffset(n)
                      setSlot(null)
                    }}
                    className={`w-20 rounded-2xl border py-3 text-center ${
                      dayOffset === n ? 'border-lime-brand bg-lime-soft' : 'border-gray-200'
                    }`}
                  >
                    <span className="block text-xs text-gray-500">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                    <span className="text-lg font-semibold">{d.getDate()}</span>
                  </button>
                )
              })}
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-8">
              {buildSlots().map((t) => {
                const taken = isTaken(specialistId, dayOffset, t)
                return (
                  <button
                    key={t}
                    disabled={taken}
                    onClick={() => setSlot(t)}
                    className={`rounded-xl border py-2 text-sm ${
                      slot === t
                        ? 'border-lime-brand bg-lime-brand font-semibold text-forest-900'
                        : taken
                          ? 'border-gray-100 text-gray-300 line-through'
                          : 'border-gray-200 hover:border-lime-brand'
                    }`}
                  >
                    {t}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <dl className="grid max-w-md gap-3 text-sm">
            {[
              ['Service', service.name],
              ['Specialist', specialist.name],
              ['When', `${formatDate(date)} at ${slot}`],
              ['Duration', `${service.durationMinutes} min`],
              ['Price', money(service.priceCents)],
              ['Deposit due now', money(service.depositCents)],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between border-b pb-2">
                <dt className="text-gray-500">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
        )}
      </section>

      <div className="flex justify-between">
        <button
          disabled={step === 0}
          onClick={() => setStep(step - 1)}
          className="rounded-full bg-white px-6 py-3 text-sm font-medium shadow-sm disabled:opacity-40"
        >
          Back
        </button>
        <button
          disabled={!canContinue}
          onClick={() => (step === 3 ? setBooked(true) : setStep(step + 1))}
          className="rounded-full bg-lime-brand px-8 py-3 text-sm font-semibold text-forest-900 disabled:opacity-40"
        >
          {step === 3 ? 'Confirm booking' : 'Continue'}
        </button>
      </div>
    </div>
  )
}
