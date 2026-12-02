// Builds the hotel list the pages use from src/data/hotels.js (edit hotels there).
import { HOTEL_LIST, PHOTO_COUNTS, PHOTO_CREDITS } from '@/data/hotels'

export { PHOTO_CREDITS }

export const HOTELS = HOTEL_LIST.map((h) => {
  const images = [`/hotels/${h.id}.jpg`]
  for (let i = 2; i <= (PHOTO_COUNTS[h.id] || 1); i++) images.push(`/hotels/${h.id}-${i}.jpg`)
  return { ...h, images, exterior: images[0], credit: PHOTO_CREDITS[images[0]] || null }
})

export const HOTEL_AREAS = ['All areas', ...Array.from(new Set(HOTELS.map((h) => h.area)))]

export const directionsUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`
