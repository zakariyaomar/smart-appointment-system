// Rule-based helpers: instant emergency warnings, specialty hints and an offline fallback.
// Answers normally come from the AI endpoint (see askAI).
const DISCLAIMER = 'This is general information, not a medical diagnosis.'

const emergency = /(chest pain|can'?t breathe|cannot breathe|difficulty breathing|trouble breathing|unconscious|severe bleeding|stroke|suicid)/i

const rules = [
  { test: /(tooth|teeth|dental|gum|cavity|jaw)/i, specialty: 'Dentist', text: 'Tooth or gum pain can come from decay or infection. Rinse with warm salt water and avoid very hot or cold food until you are seen.' },
  { test: /(heart|palpitation|blood pressure|cholesterol)/i, specialty: 'Cardiologist', text: 'Heart-related symptoms should be checked. Rest, avoid heavy exertion and note when the symptoms happen.' },
  { test: /(child|baby|kid|toddler|infant)/i, specialty: 'Pediatrician', text: 'For children, keep them hydrated and rested, and monitor their temperature.' },
  { test: /(skin|rash|acne|itch|eczema)/i, specialty: 'Dermatologist', text: 'Skin problems vary a lot. Avoid scratching and harsh products until a specialist has looked at it.' },
  { test: /(eye|vision|blurry|sight)/i, specialty: 'Eye Specialist', text: 'Eye or vision changes are best examined promptly. Avoid rubbing your eyes in the meantime.' },
  { test: /(fever|cough|cold|flu|covid|sore throat|headache|body ache|tired|nausea|stomach)/i, specialty: 'General Physician', text: 'That sounds like it could be a common infection such as a cold or flu. Rest, drink fluids and use paracetamol for fever if suitable for you. Get tested if symptoms last more than a few days.' },
]

const EMERGENCY_REPLY =
  'These symptoms can be serious. Please call your local emergency number or go to the nearest emergency room right away.'

export const isEmergency = (text) => emergency.test(text)

export function detectSpecialty(text) {
  if (/(book|appointment|schedule)/i.test(text)) return 'Doctor'
  return rules.find((r) => r.test.test(text))?.specialty
}

// Asks the server, which forwards to OpenAI or Anthropic. Keys never reach the browser.
export async function askAI(messages) {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
  })
  if (!res.ok) throw new Error(`Chat request failed (${res.status})`)
  return res.json()
}

// Offline fallback used when the AI service is unavailable
export function getReply(input) {
  const text = input.trim()

  if (emergency.test(text)) {
    return { text: EMERGENCY_REPLY }
  }

  const rule = rules.find((r) => r.test.test(text))
  if (rule) {
    return {
      text: `${rule.text} Watch for severe symptoms such as trouble breathing or a very high fever, and see a doctor if they occur. ${DISCLAIMER}`,
      specialty: rule.specialty,
    }
  }

  if (/^(hi|hello|hey|salam|good (morning|afternoon|evening))\b/i.test(text)) {
    return { text: 'Hello! I am your virtual health assistant. Tell me your symptoms or ask how to book an appointment.' }
  }

  if (/(book|appointment|schedule|reschedule|cancel)/i.test(text)) {
    return { text: 'You can book in a few steps: choose a service, select a doctor, then pick a time.', specialty: 'Doctor' }
  }

  if (/(thank|thanks|bye)/i.test(text)) {
    return { text: 'Take care and feel better soon!' }
  }

  return {
    text: `I am not sure I understood. Try describing your symptoms, for example "I have a fever and cough", or ask about booking. ${DISCLAIMER}`,
  }
}

export const suggestions = ['I have a fever and sore throat', 'My tooth hurts', 'How do I book an appointment?']
