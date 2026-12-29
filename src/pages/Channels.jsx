import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../components/Loader'
import Metrics from '../components/Metrics'
import { listChannels } from '../data'
import { filterVideos, formatDuration, summarize } from '../lib/analytics'
import { PLATFORMS } from '../lib/platforms'
import { usePageTitle } from '../lib/usePageTitle'

const percent = (value) => (value === null ? 'None' : `${value}%`)

export default function Channels({ platform }) {
  const { name, items, captioned } = PLATFORMS[platform]
  usePageTitle(`${name} channels`)
  const [channels, setChannels] = useState(null)
  const [period, setPeriod] = useState('all')

  useEffect(() => {
    let current = true
    listChannels(platform).then((list) => current && setChannels(list))
    return () => { current = false }
  }, [platform])

  if (!channels) return <main id="maincontent" className="main"><Loader /></main>
  const rows = channels.map((channel) => ({ ...channel, ...summarize(filterVideos(channel.videos, period)) }))
  const total = summarize(filterVideos(channels.flatMap((channel) => channel.videos), period))
  return (
    <main id="maincontent" className="main">
      <div className="channels">
        <section className="section section--intro" aria-label="Channels introduction">
          <Link className="channels__back" to="/">Back to platforms</Link>
          <div className="channels__header">
            <h1 className="channels__title">{name} channels</h1>
            <Link to={`/${platform}/add`} className="channels__button-add">Add channel</Link>
          </div>
          <div className="channels__actions">
            <form className="channels__filters">
              <div className="channels__filters-group">
                <label htmlFor="period" className="channels__filters-label">Date range:</label>
                <select className="channels__filters-select" id="period" value={period} onChange={(event) => setPeriod(event.target.value)}>
                  <option value="all">All</option>
                  <option value="audit">Audit year (2024)</option>
                </select>
              </div>
            </form>
          </div>
        </section>
        <section className="section section--data" aria-label="Channels">
          <Metrics block="channels" items={[
            { label: 'Channels', value: channels.length },
            { label: items, value: total.count },
            { label: `${captioned} (${total.captioned})`, value: total.percent ?? 'None', after: total.percent === null ? '' : '%' },
            { label: 'Duration', value: formatDuration(total.seconds) },
          ]} />
          <div className="table-container" role="region" aria-label="Channels table" tabIndex={0}>
            <table className="table">
              <thead><tr>{['Name', 'ID', 'Duration', items, captioned, `% ${captioned.toLowerCase()}`].map((heading) => <th scope="col" key={heading}>{heading}</th>)}</tr></thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.id}>
                    <td><Link to={`/${platform}/channels/${row.id}`}>{row.name}</Link></td>
                    <td>{row.id}</td><td>{formatDuration(row.seconds)}</td>
                    <td>{row.count}</td><td>{row.captioned}</td><td>{percent(row.percent)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}
