// MOCK DATA. Every channel, video, date and number here is invented.
// Nothing was copied from a real account.

const FORMATS = ['a short guide', 'questions and answers', 'full session', 'highlights', 'step by step', 'behind the scenes']

const CHANNELS = {
  youtube: [
    ['sample-yt-garden', 'Example Garden Society', 34, 0.62, ['Pruning roses', 'Starting seeds indoors', 'Healthy compost', 'Shade planting', 'Winter mulch', 'Growing tomatoes']],
    ['sample-yt-astronomy', 'Example Astronomy Club', 27, 0.81, ['Finding Saturn', 'Choosing a telescope', 'Meteor shower night', 'Moon craters', 'Dark sky maps']],
    ['sample-yt-library', 'Example Town Library', 41, 0.44, ['Story hour', 'Local history talk', 'Book repair', 'Writing group', 'Poetry evening', 'Map collection']],
    ['sample-yt-cooking', 'Example Cooking School', 22, 0.27, ['Knife skills', 'Weeknight soup', 'Sourdough basics', 'Pickling vegetables', 'Fresh pasta']],
  ],
  vimeo: [
    ['sample-vm-film', 'Example Film Workshop', 19, 0.74, ['Lighting a scene', 'Recording clean sound', 'Editing a montage', 'Storyboards']],
    ['sample-vm-dance', 'Example Dance Company', 16, 0.31, ['Spring rehearsal', 'Warm-up routine', 'Stage design', 'Costume fitting']],
    ['sample-vm-pottery', 'Example Pottery Studio', 24, 0.58, ['Throwing a bowl', 'Mixing glazes', 'Loading the kiln', 'Hand building', 'Trimming a foot']],
  ],
  soundcloud: [
    ['sample-sc-radio', 'Example Community Radio', 30, 0.4, ['Morning show', 'Neighborhood news', 'Music hour', 'Farm report', 'Weekend calendar']],
    ['sample-sc-nature', 'Example Nature Podcast', 18, 0.83, ['Owls at dusk', 'Life in a tide pool', 'Following foxes', 'Old forests']],
  ],
}

// Small seeded random number generator, so the sample data is the same on every visit.
function seededRandom(text) {
  let seed = 2166136261
  for (const letter of text) seed = Math.imul(seed ^ letter.charCodeAt(0), 16777619)
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function makeChannel(id, name, count, captionRate, topics) {
  const random = seededRandom(id)
  const firstDay = Date.UTC(2022, 0, 10)
  const days = 1240 // January 2022 to June 2025
  const videos = Array.from({ length: count }, (_, i) => ({
    id: `${id}-${String(i + 1).padStart(3, '0')}`,
    name: `${topics[i % topics.length]}: ${FORMATS[Math.floor(i / topics.length + (i % topics.length)) % FORMATS.length]}`,
    published: new Date(firstDay + Math.floor(((i + random()) / count) * days) * 86400000).toISOString().slice(0, 10),
    seconds: Math.round(90 + random() ** 3 * 5400),
    captioned: random() < captionRate,
  }))
  return { id, name, updated: '2025-06-15', videos }
}

export function initialChannels() {
  return Object.fromEntries(
    Object.entries(CHANNELS).map(([platform, list]) => [platform, list.map((channel) => makeChannel(...channel))]),
  )
}
