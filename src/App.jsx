import { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import SampleBanner from './components/SampleBanner'
import AddChannel from './pages/AddChannel'
import Channel from './pages/Channel'
import Channels from './pages/Channels'
import Home from './pages/Home'
import Login from './pages/Login'
import NotFound from './pages/NotFound'
import { PLATFORMS } from './lib/platforms'

const ENTERED = 'media-analytics-demo-entered'

function wasEntered() {
  try { return sessionStorage.getItem(ENTERED) === 'yes' } catch { return false }
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const [entered, setEntered] = useState(wasEntered)

  function change(value) {
    try { sessionStorage.setItem(ENTERED, value ? 'yes' : 'no') } catch { /* lasts until reload */ }
    setEntered(value)
    window.scrollTo(0, 0)
  }

  // Not a real sign-in. It stands in for the original login screen.
  if (!entered) return <><SampleBanner /><Login onEnter={() => change(true)} /></>

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ScrollToTop />
      <a className="skip-to-content-link" href="#maincontent">Skip to main content</a>
      <SampleBanner />
      <div className="app">
        <Header onLeave={() => change(false)} />
        <Routes>
          <Route path="/" element={<Home />} />
          {Object.keys(PLATFORMS).flatMap((platform) => [
            <Route key={platform} path={`/${platform}`} element={<Channels key={platform} platform={platform} />} />,
            <Route key={`${platform}-add`} path={`/${platform}/add`} element={<AddChannel key={platform} platform={platform} />} />,
            <Route key={`${platform}-one`} path={`/${platform}/channels/:id`} element={<Channel key={platform} platform={platform} />} />,
          ])}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
