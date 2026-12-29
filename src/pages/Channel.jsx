import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Loader from '../components/Loader'
import LoaderSmall from '../components/LoaderSmall'
import Metrics from '../components/Metrics'
import Download from '../svg/Download'
import NotFound from './NotFound'
import { getChannel, refreshChannel } from '../data'
import { SAMPLE_RATE, estimatedCost, filterVideos, formatDate, formatDuration, summarize, videosToCsv } from '../lib/analytics'
import { PLATFORMS } from '../lib/platforms'
import { usePageTitle } from '../lib/usePageTitle'

function downloadCsv(filename, videos) {
  const url = URL.createObjectURL(new Blob([videosToCsv(videos)], { type: 'text/csv;charset=utf-8' }))
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

export default function Channel({ platform }) {
  const { id } = useParams()
  const { name, items, captioned } = PLATFORMS[platform]
  const [channel, setChannel] = useState(undefined)
  const [period, setPeriod] = useState('all')
  const [captions, setCaptions] = useState('all')
  const [refreshing, setRefreshing] = useState(false)
  usePageTitle(channel?.name ?? `${name} channel`)

  useEffect(() => {
    let current = true
    getChannel(platform, id).then((found) => current && setChannel(found))
    return () => { current = false }
  }, [platform, id])

  if (channel === undefined) return <main id="maincontent" className="main"><Loader /></main>
  if (channel === null) return <NotFound />

  async function refresh() {
    setRefreshing(true)
    setChannel(await refreshChannel(platform, id))
    setRefreshing(false)
  }

  const videos = filterVideos(channel.videos, period, captions)
  const total = summarize(videos)
  return (
    <main id="maincontent" className="main">
      <div className="channel">
        <section className="section section--intro" aria-label="Channel introduction">
          <Link className="channels__back" to={`/${platform}`}>Back to channels</Link>
          <div className="channel__header">
            <div className="channel__info">
              <h1 className="channel__title">{channel.name}</h1>
              <span className="channel__id">({channel.id})</span>
            </div>
            <div className="channel__update">
              <button type="button" className="channel__button-refresh" onClick={refresh} disabled={refreshing}>
                {refreshing && <LoaderSmall />}<span>Refresh data</span>
              </button>
              <div className="channel__timestamp" role="status">{refreshing ? 'Refreshing' : `Updated: ${formatDate(channel.updated)}`}</div>
            </div>
          </div>
          <div className="channel__actions">
            <form className="channel__filters">
              <div className="channel__filters-group">
                <label htmlFor="period" className="channel__filters-label">Date range:</label>
                <select className="channel__filters-select" id="period" value={period} onChange={(event) => setPeriod(event.target.value)}>
                  <option value="all">All</option>
                  <option value="before">Before 2024</option>
                  <option value="audit">Audit year (2024)</option>
                  <option value="after">After 2024</option>
                </select>
              </div>
              <div className="channel__filters-group">
                <label htmlFor="captions" className="channel__filters-label">{captioned}:</label>
                <select className="channel__filters-select" id="captions" value={captions} onChange={(event) => setCaptions(event.target.value)}>
                  <option value="all">All</option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </form>
          </div>
        </section>
        <section className="section section--data" aria-label="Channel media">
          <Metrics block="channel" items={[
            { label: items, value: total.count },
            { label: `${captioned} (${total.captioned})`, value: total.percent ?? 'None', after: total.percent === null ? '' : '%' },
            { label: 'Est. cost', value: total.cost.toLocaleString('en-US'), before: '$' },
            { label: 'Duration', value: formatDuration(total.seconds) },
          ]} />
          <p className="channel__rate">Estimated cost is what it would take to caption the rest, at a made-up rate of ${SAMPLE_RATE.toFixed(2)} a minute.</p>
          <div className="table-container" role="region" aria-label={`${items} table`} tabIndex={0}>
            <table className="table">
              <thead><tr>{['#', 'Name', 'ID', 'Publish date', 'Duration', 'Est. cost', 'Text alternative'].map((heading) => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
              <tbody>
                {videos.map((video, index) => (
                  <tr key={video.id}>
                    <td>{index + 1}</td><td>{video.name}</td><td>{video.id}</td>
                    <td>{formatDate(video.published)}</td><td>{formatDuration(video.seconds)}</td>
                    <td>${estimatedCost(video)}</td><td>{video.captioned ? 'yes' : 'no'}</td>
                  </tr>
                ))}
                {!videos.length && <tr><td colSpan={7}>Nothing matches these filters.</td></tr>}
              </tbody>
            </table>
          </div>
          <div className="channel__export">
            <button type="button" className="channel__export-button" onClick={() => downloadCsv(`sample-data-${channel.id}.csv`, videos)}>
              <span className="channel__export-icon"><Download /></span>Export list (csv)
            </button>
          </div>
        </section>
      </div>
    </main>
  )
}
