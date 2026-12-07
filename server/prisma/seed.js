import 'dotenv/config'
import { getPrisma } from '../src/lib/prisma.js'

const prisma = getPrisma()

const services = [
  { name: 'General Consultation', description: 'Standard 30-minute consultation', durationMinutes: 30, priceCents: 5000, depositCents: 1000 },
  { name: 'Dental Cleaning', description: 'Routine cleaning and check-up', durationMinutes: 45, priceCents: 8000, depositCents: 2000 },
  { name: 'Haircut & Styling', description: 'Cut, wash and style', durationMinutes: 60, priceCents: 4500, depositCents: 1000 },
]

const doctors = [
  { name: 'Dr. Ali Khan', email: 'ali.khan@example.com', title: 'General Physician', services: ['General Consultation'] },
  { name: 'Dr. Sara Ahmed', email: 'sara.ahmed@example.com', title: 'Pediatrician', services: ['General Consultation'] },
  { name: 'Dr. Hassan', email: 'hassan@example.com', title: 'Dentist', services: ['General Consultation', 'Dental Cleaning'] },
  { name: 'Dr. Fatima Noor', email: 'fatima.noor@example.com', title: 'Cardiologist', services: ['General Consultation'] },
  { name: 'Dr. Emily Johnson', email: 'emily.johnson@example.com', title: 'Pediatrician', services: ['General Consultation'] },
  { name: 'Dr. Amina Yusuf', email: 'amina.yusuf@example.com', title: 'Dentist', services: ['General Consultation', 'Dental Cleaning'] },
  { name: 'Dr. Michael Lee', email: 'michael.lee@example.com', title: 'Dermatologist', services: ['General Consultation'] },
  { name: 'Dr. Layla Abdi', email: 'layla.abdi@example.com', title: 'Gynecologist', services: ['General Consultation'] },
  { name: 'Dr. Omar Farah', email: 'omar.farah@example.com', title: 'Orthopedic Specialist', services: ['General Consultation'] },
  { name: 'Dr. Hodan Warsame', email: 'hodan.warsame@example.com', title: 'Eye Specialist', services: ['General Consultation'] },
  { name: 'Dr. Yusuf Ibrahim', email: 'yusuf.ibrahim@example.com', title: 'Neurologist', services: ['General Consultation'] },
]

async function main() {
  for (const service of services) {
    const existing = await prisma.service.findFirst({ where: { name: service.name } })
    if (!existing) await prisma.service.create({ data: service })
  }
  console.log(`Seeded ${services.length} services`)

  // Placeholder profiles: a real doctor claims one by signing up with the same verified email.
  for (const doctor of doctors) {
    const user = await prisma.user.upsert({
      where: { email: doctor.email },
      update: {},
      create: { authId: `seed-${doctor.email}`, email: doctor.email, name: doctor.name, role: 'EMPLOYEE' },
    })
    const employee = await prisma.employee.upsert({
      where: { userId: user.id },
      update: {},
      create: { userId: user.id, title: doctor.title },
    })
    for (const name of doctor.services) {
      const service = await prisma.service.findFirst({ where: { name } })
      if (service) {
        await prisma.employeeService.upsert({
          where: { employeeId_serviceId: { employeeId: employee.id, serviceId: service.id } },
          update: {},
          create: { employeeId: employee.id, serviceId: service.id },
        })
      }
    }
  }
  console.log(`Seeded ${doctors.length} doctors`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exitCode = 1
  })
  .finally(() => prisma.$disconnect())
