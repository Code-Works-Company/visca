// Helpers for school data. The schools themselves live in src/data/schools.js.

const clean = (v) => (typeof v === 'string' ? v.replace(/\s+/g, ' ').trim() : v == null ? '' : String(v).trim())

const toNumber = (v) => {
  const n = parseFloat(v)
  return Number.isFinite(n) ? n : null
}

export const slugify = (name = '') =>
  name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

// Turns an entry from src/data/schools.js into the shape the pages use
export function normalizeSchool(raw = {}) {
  const name = clean(raw.name)
  const emails = (raw.emails || []).map(clean).filter(Boolean)
  const pics = (raw.photos || []).filter(Boolean)
  return {
    id: slugify(name),
    name,
    address: clean(raw.address),
    counselor_name: clean(raw.counselor_name),
    counselor_email: emails.join(', '),
    emails,
    counselor_phone: clean(raw.counselor_phone),
    contact_point: clean(raw.contact_point),
    notes: clean(raw.notes),
    preferred_time: clean(raw.preferred_time),
    profile: clean(raw.profile),
    website: clean(raw.website),
    calendar: clean(raw.calendar),
    pic: pics[0] || '',
    pics,
    logo: clean(raw.logo),
    latitude: toNumber(raw.latitude),
    longitude: toNumber(raw.longitude),
  }
}

// "9:45 - 10:05; 12:45 - 13:25" -> ['9:45 - 10:05', '12:45 - 13:25']
export const visitSlots = (school) =>
  (school?.preferred_time || '')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)

// One link that addresses every counselor listed for the school
export const mailtoHref = (school, subject) =>
  `mailto:${(school?.emails?.length ? school.emails : [school?.counselor_email]).join(',')}${
    subject ? `?subject=${encodeURIComponent(subject)}` : ''
  }`

// Hanoi districts, longest first so "Nam Từ Liêm" wins over a shorter match
const DISTRICTS = [
  'Bắc Từ Liêm',
  'Nam Từ Liêm',
  'Hai Bà Trưng',
  'Thanh Xuân',
  'Hoàn Kiếm',
  'Hoàng Mai',
  'Long Biên',
  'Hoài Đức',
  'Cầu Giấy',
  'Ba Đình',
  'Đống Đa',
  'Đông Anh',
  'Gia Lâm',
  'Hà Đông',
  'Tây Hồ',
]
// A few addresses name a landmark instead of the district
const LANDMARKS = { 'Royal City': 'Thanh Xuân' }

// "G9, Khu đô thị Ciputra, Tây Hồ, Hà Nội, Vietnam" -> "Tây Hồ, Hà Nội"
export const districtOf = (address = '') => {
  const district =
    DISTRICTS.find((d) => address.includes(d)) || Object.entries(LANDMARKS).find(([k]) => address.includes(k))?.[1]
  return district ? `${district}, Hà Nội` : 'Hà Nội'
}
