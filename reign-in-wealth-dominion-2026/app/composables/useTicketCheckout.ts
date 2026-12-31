import { eventCode, type Ticket } from '#shared/types/ticket-pricing'

type Attendee = { name: string; email: string }

export function useTicketCheckout() {
  const loading = ref(false)
  const error = ref('')
  // Reuse a key when the first request timed out. Only keep contact data in memory.
  let previous = ''
  let attemptId: string | undefined

  async function checkout(ticket: Ticket, quantity: number, attendee: Attendee) {
    if (loading.value) return
    loading.value = true
    error.value = ''
    try {
      const details = { eventCode, ticketId: ticket.id, quantity, attendee }
      const current = JSON.stringify(details)
      if (current !== previous) {
        previous = current
        attemptId = globalThis.crypto?.randomUUID?.()
      }
      const result = await $fetch('/api/checkout', {
        method: 'POST',
        body: { ...details, attemptId },
        retry: 0,
        timeout: 25000,
      })
      if (!result?.url) throw new Error('Missing payment link')
      window.location.assign(result.url)
    } catch (err: any) {
      error.value = err?.data?.statusMessage ||
        'We couldn’t open checkout. Check your connection and try again.'
      loading.value = false
    }
  }

  // Going back from Stripe can restore this page from the browser cache.
  const resume = () => { loading.value = false }
  onMounted(() => window.addEventListener('pageshow', resume))
  onUnmounted(() => window.removeEventListener('pageshow', resume))
  return { loading, error, checkout }
}
