const t = {
  en: {
    label: '✦   Top Picks',
    title: 'Customer Favorites',
    sub: 'The products our community loves most',
    viewAll: 'View All →',
    products: [
      { brand: 'COSRX', name: 'Advanced Snail 96 Mucin Power Essence', price: '$24.99', old: '$32', badge: 'Bestseller', cat: 'Serum', emoji: '🧴', badgeColor: null, bg: null },
      { brand: 'Beauty of Joseon', name: 'Relief Sun Rice + Probiotics SPF50+', price: '$19.99', old: null, badge: 'Trending', cat: 'Sunscreen', emoji: '☀️', badgeColor: '#C9A84C', bg: 'linear-gradient(135deg,#FBF4E3,#E6F4F4)' },
      { brand: 'Anua', name: 'Heartleaf Pore Control Cleansing Oil', price: '$22.99', old: null, badge: 'New', cat: 'Cleanser', emoji: '🌿', badgeColor: '#4AABAA', bg: null },
      { brand: 'SKIN1004', name: 'Madagascar Centella Ampoule 100ml', price: '$17.99', old: '$24', badge: null, cat: 'Ampoule', emoji: '✨', badgeColor: null, bg: null },
    ],
  },
  es: {
    label: '✦   Favoritos',
    title: 'Favoritos de Clientes',
    sub: 'Los productos que más ama nuestra comunidad',
    viewAll: 'Ver Todo →',
    products: [
      { brand: 'COSRX', name: 'Esencia Avanzada de Mucina de Caracol 96', price: '$24.99', old: '$32', badge: 'Más Vendido', cat: 'Sérum', emoji: '🧴', badgeColor: null, bg: null },
      { brand: 'Beauty of Joseon', name: 'Protector Solar Relief Rice + Probióticos SPF50+', price: '$19.99', old: null, badge: 'Tendencia', cat: 'Protector', emoji: '☀️', badgeColor: '#C9A84C', bg: 'linear-gradient(135deg,#FBF4E3,#E6F4F4)' },
      { brand: 'Anua', name: 'Aceite Limpiador Heartleaf Control de Poros', price: '$22.99', old: null, badge: 'Nuevo', cat: 'Limpiador', emoji: '🌿', badgeColor: '#4AABAA', bg: null },
      { brand: 'SKIN1004', name: 'Ampolla de Centella de Madagascar 100ml', price: '$17.99', old: '$24', badge: null, cat: 'Ampolla', emoji: '✨', badgeColor: null, bg: null },
    ],
  },
}

export default function Bestsellers({ lang = 'en' }) {
  const l = t[lang]
  return (
    <section className="bestsellers">
      <div className="section-header">
        <div>
          <div className="section-label" style={{ justifyContent: 'flex-start' }}><span>{l.label}</span></div>
          <h2 style={{ textAlign: 'left' }}>{l.title}</h2>
          <p style={{ fontSize: '14px', color: 'var(--mid)', fontWeight: 300, marginTop: '6px' }}>{l.sub}</p>
        </div>
        <a className="view-all" href="#">{l.viewAll}</a>
      </div>
      <div className="prod-grid">
        {l.products.map((p, i) => (
          <div key={i} className="prod-card">
            <div className="prod-img" style={p.bg ? { background: p.bg } : {}}>
              <div style={{ fontSize: '60px' }}>{p.emoji}</div>
              {p.badge && (
                <div className="prod-badge" style={p.badgeColor ? { background: p.badgeColor } : {}}>
                  {p.badge}
                </div>
              )}
              <div className="prod-cat">{p.cat}</div>
            </div>
            <div className="prod-brand">{p.brand}</div>
            <div className="prod-name">{p.name}</div>
            <span className="prod-price">{p.price}</span>
            {p.old && <span className="prod-old">{p.old}</span>}
          </div>
        ))}
      </div>
    </section>
  )
}
