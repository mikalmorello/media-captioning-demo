// Audit year used by the date filters: the start is included, the end is not.
export const AUDIT_START = '2024-01-01'
export const AUDIT_END = '2025-01-01'

// Invented rate for the cost estimate, in dollars per minute.
export const SAMPLE_RATE = 1.5

export const PERIODS = {
  all: () => true,
  before: (video) => video.published < AUDIT_START,
  audit: (video) => video.published >= AUDIT_START && video.published < AUDIT_END,
  after: (video) => video.published >= AUDIT_END,
}

export function filterVideos(videos, period = 'all', captions = 'all') {
  return videos
    .filter(PERIODS[period])
    .filter((video) => captions === 'all' || video.captioned === (captions === 'yes'))
    .sort((a, b) => b.published.localeCompare(a.published))
}

export function estimatedCost(video) {
  return video.captioned ? 0 : Math.ceil(Math.ceil(video.seconds / 60) * SAMPLE_RATE)
}

export function summarize(videos) {
  const captioned = videos.filter((video) => video.captioned).length
  return {
    count: videos.length,
    captioned,
    percent: videos.length ? Math.round((captioned / videos.length) * 100) : null,
    seconds: videos.reduce((total, video) => total + video.seconds, 0),
    cost: videos.reduce((total, video) => total + estimatedCost(video), 0),
  }
}

export function formatDuration(seconds) {
  const minutes = Math.round(seconds / 60)
  const hours = Math.floor(minutes / 60)
  return hours ? `${hours}h ${minutes % 60}m` : `${minutes}m`
}

export function formatDate(date) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC',
  })
}

function csvCell(value) {
  let text = String(value)
  if (/^[=+\-@\t\r]/.test(text)) text = `'${text}` // stops spreadsheets running it as a formula
  return `"${text.replaceAll('"', '""')}"`
}

export function videosToCsv(videos) {
  const rows = [['#', 'Name', 'ID', 'Publish date', 'Duration', 'Estimated cost', 'Text alternative', 'Note']]
  videos.forEach((video, index) => rows.push([
    index + 1, video.name, video.id, video.published, formatDuration(video.seconds),
    estimatedCost(video), video.captioned ? 'yes' : 'no', 'Sample data',
  ]))
  return rows.map((row) => row.map(csvCell).join(',')).join('\r\n')
}
