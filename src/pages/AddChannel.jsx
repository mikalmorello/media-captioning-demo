import { useState } from 'react'
import { Link } from 'react-router-dom'
import Loader from '../components/Loader'
import { addChannel } from '../data'
import { PLATFORMS } from '../lib/platforms'
import { usePageTitle } from '../lib/usePageTitle'

export default function AddChannel({ platform }) {
  const { name } = PLATFORMS[platform]
  usePageTitle(`Add a ${name} channel`)
  const [value, setValue] = useState('')
  const [loading, setLoading] = useState(false)
  const [added, setAdded] = useState(null)

  async function submit(event) {
    event.preventDefault()
    if (!value.trim()) return
    setAdded(null)
    setLoading(true)
    setAdded(await addChannel(platform, value.trim()))
    setLoading(false)
    setValue('')
  }

  return (
    <main id="maincontent" className="main main--padded">
      <Link to={`/${platform}`}>Back to channels</Link>
      <h1>Add {name} channel</h1>
      <p>This demo does not look anything up. Type any name and it makes a channel of sample {PLATFORMS[platform].items.toLowerCase()}, kept in this browser tab only.</p>
      <form className="form" onSubmit={submit}>
        <label className="form__label" htmlFor="channelName">Channel name</label>
        <input id="channelName" className="form__input" type="text" maxLength={60} required value={value} onChange={(event) => setValue(event.target.value)} />
        <button className="form__button" type="submit" disabled={loading}>Add channel</button>
      </form>
      <p role="status">{added && <Link to={`/${platform}/channels/${added.id}`}>{added.name} has loaded</Link>}</p>
      {loading && <Loader />}
    </main>
  )
}
