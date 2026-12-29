import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, test } from 'vitest'
import { initialChannels } from './data/mockChannels'
import { estimatedCost, filterVideos, formatDuration, summarize, videosToCsv } from './lib/analytics'

const video = (changes) => ({ id: 'a', name: 'A', published: '2024-06-01', seconds: 61, captioned: false, ...changes })

describe('analytics', () => {
  test('the audit year includes its first day and its last', () => {
    const videos = ['2023-12-31', '2024-01-01', '2024-12-31', '2025-01-01'].map((published) => video({ published }))
    expect(filterVideos(videos, 'before')).toHaveLength(1)
    expect(filterVideos(videos, 'audit').map((v) => v.published)).toEqual(['2024-12-31', '2024-01-01'])
    expect(filterVideos(videos, 'after')).toHaveLength(1)
  })

  test('only uncaptioned media costs money, per started minute', () => {
    expect(estimatedCost(video())).toBe(3)
    expect(estimatedCost(video({ captioned: true }))).toBe(0)
  })

  test('summaries handle an empty list', () => {
    expect(summarize([])).toEqual({ count: 0, captioned: 0, percent: null, seconds: 0, cost: 0 })
    expect(summarize([video(), video({ captioned: true })]).percent).toBe(50)
  })

  test('durations roll minutes over into hours', () => {
    expect(formatDuration(3599)).toBe('1h 0m')
    expect(formatDuration(150)).toBe('3m')
  })

  test('CSV escapes quotes, defuses formulas and says the data is a sample', () => {
    const csv = videosToCsv([video({ name: '=1+"2"' })])
    expect(csv).toContain(`"'=1+""2"""`)
    expect(csv).toContain('"Sample data"')
  })
})

describe('demo safety', () => {
  test('every sample channel is labeled as one and ids are unique', () => {
    const channels = Object.values(initialChannels()).flat()
    channels.forEach((channel) => {
      expect(channel.id).toMatch(/^sample-/)
      expect(channel.name).toMatch(/^Example /)
    })
    const ids = channels.flatMap((channel) => channel.videos.map((v) => v.id))
    expect(new Set(ids).size).toBe(ids.length)
  })

  test('the source makes no outside connections', () => {
    const files = readdirSync('src', { recursive: true }).filter((file) => /\.(jsx?|scss)$/.test(file) && !file.endsWith('.test.js'))
    files.forEach((file) => {
      const text = readFileSync(join('src', file), 'utf8').replaceAll('http://www.w3.org/', '')
      expect(text, file).not.toMatch(/https?:\/\/|\bfetch\(|XMLHttpRequest|sendBeacon|WebSocket|import\.meta\.env\.VITE_/)
    })
  })
})
