const SYSTEM_PROMPT = `You are MediBook's virtual health assistant on a medical appointment booking website.
- Give short, clear, general health information (under 120 words) in plain language.
- You are not a doctor: never diagnose, never give prescription drug doses, and say a doctor should confirm.
- If symptoms could be serious or an emergency (chest pain, trouble breathing, stroke signs, severe bleeding, self-harm), tell the user to call their local emergency number immediately.
- When useful, name the kind of specialist to see and encourage booking an appointment on MediBook.
- Politely decline questions unrelated to health or booking appointments.`

const TIMEOUT_MS = 20_000

export class AiUnavailableError extends Error {}

async function askOpenAI(messages, signal) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    signal,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.OPENAI_API_KEY}` },
    body: JSON.stringify({
      model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
      max_tokens: 400,
      messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    }),
  })
  if (!res.ok) throw new Error(`OpenAI responded ${res.status}`)
  const data = await res.json()
  const text = data.choices?.[0]?.message?.content?.trim()
  if (!text) throw new Error('OpenAI returned no content')
  return text
}

async function askAnthropic(messages, signal) {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    signal,
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: process.env.ANTHROPIC_MODEL ?? 'claude-3-5-haiku-latest',
      max_tokens: 400,
      system: SYSTEM_PROMPT,
      messages,
    }),
  })
  if (!res.ok) throw new Error(`Anthropic responded ${res.status}`)
  const data = await res.json()
  const text = data.content?.find((b) => b.type === 'text')?.text?.trim()
  if (!text) throw new Error('Anthropic returned no content')
  return text
}

// Tries the preferred provider first (AI_PROVIDER, default openai) and falls back to the other one.
export async function askAssistant(history) {
  // Anthropic requires the conversation to start with a user message
  const first = history.findIndex((m) => m.role === 'user')
  const messages = first === -1 ? [] : history.slice(first)

  const providers = [
    { name: 'openai', key: process.env.OPENAI_API_KEY, ask: askOpenAI },
    { name: 'anthropic', key: process.env.ANTHROPIC_API_KEY, ask: askAnthropic },
  ]
  if (process.env.AI_PROVIDER === 'anthropic') providers.reverse()

  const available = providers.filter((p) => p.key)
  if (available.length === 0) throw new AiUnavailableError('No AI provider is configured')

  for (const p of available) {
    try {
      const reply = await p.ask(messages, AbortSignal.timeout(TIMEOUT_MS))
      return { reply, provider: p.name }
    } catch (err) {
      console.error(`[chat] ${p.name} failed:`, err.message)
    }
  }
  throw new AiUnavailableError('All AI providers failed')
}
