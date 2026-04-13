const t = {
  en: {
    tagline: 'Authentic Korean skincare for every skin type. Sourced directly from South Korea.',
    byType: 'By Type',
    byConcern: 'By Concern',
    help: 'Help',
    typeLinks: ['Cleansers', 'Toners & Essences', 'Serums', 'Moisturizers', 'Sunscreen', 'Masks'],
    concernLinks: ['Dark Spots', 'Acne', 'Hydration', 'Anti-Aging', 'Pores', 'Sensitivity'],
    helpLinks: ['FAQ', 'Shipping Policy', 'Returns', 'Track Order', 'Contact Us'],
    copyright: '© 2026 HAEMI Korean Skin Care \u00a0·\u00a0 All rights reserved',
    bottomLinks: ['Privacy', 'Terms', 'Shipping', 'Returns'],
    brandSub: '해미 · KOREAN SKIN CARE',
  },
  es: {
    tagline: 'Cuidado coreano auténtico para cada tipo de piel. Directo desde Corea del Sur.',
    byType: 'Por Tipo',
    byConcern: 'Por Preocupación',
    help: 'Ayuda',
    typeLinks: ['Limpiadores', 'Tónicos y Esencias', 'Sérums', 'Hidratantes', 'Protector Solar', 'Mascarillas'],
    concernLinks: ['Manchas Oscuras', 'Acné', 'Hidratación', 'Anti-Edad', 'Poros', 'Sensibilidad'],
    helpLinks: ['Preguntas Frecuentes', 'Política de Envío', 'Devoluciones', 'Seguir Pedido', 'Contáctanos'],
    copyright: '© 2026 HAEMI Cuidado Coreano \u00a0·\u00a0 Todos los derechos reservados',
    bottomLinks: ['Privacidad', 'Términos', 'Envíos', 'Devoluciones'],
    brandSub: '해미 · CUIDADO COREANO',
  },
}

export default function Footer({ lang = 'en' }) {
  const l = t[lang]
  return (
    <footer>
      <div className="foot-grid">
        <div>
          <div className="foot-brand">
            <div style={{ fontSize: '40px' }}>🌸</div>
            <div>
              <div className="foot-brand-name">HAEMI</div>
              <div className="foot-brand-sub">{l.brandSub}</div>
            </div>
          </div>
          <p className="foot-tagline">{l.tagline}</p>
        </div>
        <div className="foot-col">
          <h4>{l.byType}</h4>
          {l.typeLinks.map((link, i) => <a key={i} href="#">{link}</a>)}
        </div>
        <div className="foot-col">
          <h4>{l.byConcern}</h4>
          {l.concernLinks.map((link, i) => <a key={i} href="#">{link}</a>)}
        </div>
        <div className="foot-col">
          <h4>{l.help}</h4>
          {l.helpLinks.map((link, i) => <a key={i} href="#">{link}</a>)}
        </div>
      </div>
      <div className="foot-bottom">
        <p className="foot-copyright">{l.copyright}</p>
        <div className="foot-links">
          {l.bottomLinks.map((link, i) => <a key={i} href="#">{link}</a>)}
        </div>
      </div>
    </footer>
  )
}
