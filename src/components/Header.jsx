import { useState } from 'react'

const t = {
  en: {
    shop: 'Shop',
    routines: 'Routines',
    blog: 'Blog',
    about: 'About',
    contact: 'Contact',
    tagline: '해미 · KOREAN SKIN CARE',
  },
  es: {
    shop: 'Tienda',
    routines: 'Rutinas',
    blog: 'Blog',
    about: 'Nosotros',
    contact: 'Contacto',
    tagline: '해미 · CUIDADO COREANO',
  },
}

export default function Header({ lang: langProp, onLangChange }) {
  const [internalLang, setInternalLang] = useState('en')
  const lang = langProp ?? internalLang
  const setLang = onLangChange ?? setInternalLang
  const l = t[lang]

  const toggleLang = () => setLang(lang === 'en' ? 'es' : 'en')

  return (
    <header>
      <nav className="nav-group">
        <a className="nav-link" href="#">{l.shop}</a>
        <a className="nav-link" href="#">{l.routines}</a>
        <a className="nav-link" href="#">{l.blog}</a>
      </nav>
      <div className="logo-center">
        <div className="logo-name">HAEMI</div>
        <div className="logo-sub">{l.tagline}</div>
      </div>
      <div className="header-actions">
        <a className="nav-link" href="#">{l.about}</a>
        <a className="nav-link" href="#">{l.contact}</a>
        <button className="lang-btn" onClick={toggleLang}>
          {lang === 'en' ? 'EN / ES' : 'ES / EN'}
        </button>
        <div className="cart">🛒<span className="cart-badge">3</span></div>
      </div>
    </header>
  )
}
