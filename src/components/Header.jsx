import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import Logo from '../svg/Logo'
import Youtube from '../svg/Youtube'
import Vimeo from '../svg/Vimeo'
import Soundcloud from '../svg/Soundcloud'
import User from '../svg/User'
import SvgMenu from '../svg/SvgMenu'
import { PLATFORMS } from '../lib/platforms'

const ICONS = { youtube: Youtube, vimeo: Vimeo, soundcloud: Soundcloud }

export default function Header({ onLeave }) {
  const [open, setOpen] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const label = open ? '' : 'visually-hidden'
  return (
    <header className={`header header--${open ? 'open' : 'closed'}`}>
      <div className="header__container">
        <div className="header__logo"><Link to="/"><Logo /></Link><span className="header__beta">Beta</span></div>
        <button type="button" className="header__toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Collapse' : 'Expand'}<span className="visually-hidden"> sidebar</span>
        </button>
        <button type="button" className="header__menu-toggle" aria-label="Main menu" aria-expanded={menuOpen}
          aria-controls="main-menu" onClick={() => setMenuOpen(!menuOpen)}>
          <SvgMenu />
        </button>
        <div id="main-menu" className={`header__mobile-wrapper header__mobile-wrapper--${menuOpen ? 'open' : 'closed'}`}>
          <nav className="header__nav" aria-label="Platforms">
            <div className="header__menu-title">Platforms</div>
            <ul className="header__menu">
              {Object.entries(PLATFORMS).map(([id, { name }]) => {
                const Icon = ICONS[id]
                return (
                  <li className="header__menu-item" key={id}>
                    <NavLink className="header__menu-link" to={`/${id}`} onClick={() => setMenuOpen(false)}>
                      <span className="header__menu-icon"><Icon /></span>
                      <span className={label}>{name}</span>
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="header__account">
            <button type="button" className="header__logout" onClick={onLeave}>
              <span className="header__account-icon"><User /></span>
              <span className={label}>Leave demo</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
