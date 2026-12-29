// The only place the app gets data from. Today that is mock data held in this
// browser tab. A live version would replace these four functions with calls to a
// backend that returns the same shapes. See "Running it live" in the README.
import { initialChannels, makeChannel } from './mockChannels'

const STORAGE_KEY = 'media-analytics-demo'
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

function load() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY))
    if (saved?.youtube && saved?.vimeo && saved?.soundcloud) return saved
  } catch {
    // Storage is blocked or unreadable: start from the original sample data.
  }
  return initialChannels()
}

let channels = load()

function save(next) {
  channels = next
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next))
  } catch {
    // Changes then last until the page is reloaded.
  }
}

export async function listChannels(platform) {
  return [...channels[platform]].sort((a, b) => a.name.localeCompare(b.name))
}

export async function getChannel(platform, id) {
  return channels[platform].find((channel) => channel.id === id) ?? null
}

export async function addChannel(platform, name) {
  await wait(900)
  const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'channel'
  const id = `sample-new-${slug}`
  const existing = await getChannel(platform, id)
  if (existing) return existing
  const channel = {
    ...makeChannel(id, name, 12, 0.5, ['Sample welcome', 'Sample interview', 'Sample event', 'Sample tutorial']),
    updated: new Date().toISOString().slice(0, 10),
  }
  save({ ...channels, [platform]: [...channels[platform], channel] })
  return channel
}

export async function refreshChannel(platform, id) {
  await wait(900)
  const updated = new Date().toISOString().slice(0, 10)
  save({
    ...channels,
    [platform]: channels[platform].map((channel) => (channel.id === id ? { ...channel, updated } : channel)),
  })
  return getChannel(platform, id)
}
