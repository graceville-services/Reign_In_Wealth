import { eventCode } from '../../shared/types/ticket-pricing.ts'

// A receipt must describe the session that was paid, even after sales close
// or the next conference replaces the published program.
export function registrationEdition(metadata?: Record<string, string> | null) {
  if (metadata?.eventCode === eventCode) {
    return {
      title: 'The Overtaking 2027',
      dates: 'December 10–11, 2027',
      venue: metadata.venue || '',
      inclusions: metadata.inclusions || '',
    }
  }
  return {
    title: 'Dominion 2026',
    dates: 'December 11–12, 2026',
    venue: '',
    inclusions: '',
  }
}
