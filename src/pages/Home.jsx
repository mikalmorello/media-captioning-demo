import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../components/Loader'
import Metrics from '../components/Metrics'
import { listChannels } from '../data'
import { formatDuration, summarize } from '../lib/analytics'
import { PLATFORMS } from '../lib/platforms'
import { usePageTitle } from '../lib/usePageTitle'

export default function Home() {
  usePageTitle('Platforms')
  const [platforms, setPlatforms] = useState(null)

  useEffect(() => {
    let current = true
    Promise.all(Object.keys(PLATFORMS).map(async (id) => {
      const channels = await listChannels(id)
      return { id, channels: channels.length, videos: channels.flatMap((channel) => channel.videos) }
    })).then((list) => current && setPlatforms(list))
    return () => { current = false }
  }, [])

  if (!platforms) return <main id="maincontent" className="main"><Loader /></main>
  const total = summarize(platforms.flatMap((platform) => platform.videos))
  return (
    <main id="maincontent" className="main">
      <div className="channels">
        <section className="section section--intro" aria-label="Introduction">
          <div className="channels__header"><h1 className="channels__title">Platforms</h1></div>
          <p>See how much of each platform's media has captions or a transcript, and what is left to do.</p>
        </section>
        <section className="section section--data" aria-label="All platforms">
          <Metrics block="channels" items={[
            { label: 'Channels', value: platforms.reduce((sum, platform) => sum + platform.channels, 0) },
            { label: 'Media items', value: total.count },
            { label: `With text (${total.captioned})`, value: total.percent, after: '%' },
            { label: 'Duration', value: formatDuration(total.seconds) },
          ]} />
          <div className="table-container" role="region" aria-label="Platforms table" tabIndex={0}>
            <table className="table">
              <thead><tr><th scope="col">Platform</th><th scope="col">Channels</th><th scope="col">Items</th><th scope="col">Duration</th><th scope="col">With text</th></tr></thead>
              <tbody>
                {platforms.map(({ id, channels, videos }) => {
                  const summary = summarize(videos)
                  return (
                    <tr key={id}>
                      <td><Link to={`/${id}`}>{PLATFORMS[id].name}</Link></td>
                      <td>{channels}</td><td>{summary.count}</td>
                      <td>{formatDuration(summary.seconds)}</td><td>{summary.percent}%</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
