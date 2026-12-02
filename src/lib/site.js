import FAIR from '@/data/fair'
import PLACES_DATA from '@/data/places'

export { FAIR }

// The fair section and nav link only show until the last fair date has passed
export const fairIsUpcoming = () =>
  new Date(`${FAIR.dates[FAIR.dates.length - 1].date}T23:59:59+07:00`) >= new Date()

export const NAV_LINKS = [
  { href: '/#schools', label: 'Schools' },
  { href: '/map', label: 'Map' },
  { href: '/hotels', label: 'Hotels' },
  ...(fairIsUpcoming() ? [{ href: '/#fair', label: 'University fair' }] : []),
]

// Airport and downtown, shown on the map
export const PLACES = PLACES_DATA.map((p) => ({
  ...p,
  id: p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
}))
