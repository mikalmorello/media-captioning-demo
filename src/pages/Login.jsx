import Logo from '../svg/Logo'
import { usePageTitle } from '../lib/usePageTitle'

export default function Login({ onEnter }) {
  usePageTitle('Welcome')
  return (
    <div className="login-page">
      <header className="header header--login"><Logo /><span className="header__beta">Beta</span></header>
      <main id="maincontent" className="login">
        <section className="login__section login__section--intro">
          <h1 className="login__title">Accessible Media Analytics</h1>
          <p>Audit your media platforms and determine which media elements are appropriately captioned and transcribed.</p>
        </section>
        <section className="login__section login__section--form">
          <div className="login__form">
            <h2 className="login__subtitle">Demo</h2>
            <p className="login__note">No account or password needed. Every channel, video and number inside is made up.</p>
            <button className="login__button" type="button" onClick={onEnter}>Open the demo</button>
          </div>
        </section>
      </main>
    </div>
  )
}
