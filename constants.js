// Status values are stored in English in the database; the UI translates them
// for display via i18n's tValue().
export const SHADING_OPTIONS = [
  'Not surveyed yet',
  'Optimal (0-5%)',
  'Moderate (5-15%)',
  'Heavy (15%+) - Revision Needed',
]

export const PSPCL_OPTIONS = [
  'Not started',
  'Documents Lodged',
  'Feasibility Cleared',
  'Net-Meter Ready for Installation',
  'Grid Commissioning Certified',
]

export const INVENTORY_OPTIONS = [
  'Unallocated in stock',
  'Tier-1 Panels Allocated & Staged',
  'Dispatched to Field Location',
]

export function formatINR(value) {
  const n = Number(value) || 0
  return '₹' + n.toLocaleString('en-IN')
}

export function formatDateTime(sqliteUtc) {
  // SQLite datetime('now') is UTC without a timezone marker
  const date = new Date(sqliteUtc.replace(' ', 'T') + 'Z')
  return date.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
}
