// Server-only: call from getStaticProps, never from components.
import SCHOOLS from '@/data/schools'
import { normalizeSchool } from '@/lib/schools'

// Keeps the order of src/data/schools.js: DO NOT SORT here.
export function loadSchools() {
  return SCHOOLS.map(normalizeSchool).filter((s) => s.name)
}
