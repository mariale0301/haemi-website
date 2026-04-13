const t = {
  en: {
    eyebrow: 'Korean Beauty, Curated for You',
    line1: 'Authentic',
    line2: 'K-Beauty',
    line3: 'for Every Skin Type',
    body: 'Sourced directly from South Korea. Real ingredients. Visible results. Shipped from the United States.',
    shopNow: 'Shop Now',
    quiz: 'Skin Quiz',
    trust1a: '100%', trust1b: 'Authentic',
    trust2a: 'Ships', trust2b: 'from USA',
    trust3a: '30-Day', trust3b: 'Returns',
    bestseller: '★  Bestseller',
    brand: 'COSRX',
    name: 'Advanced Snail 96 Mucin Power Essence',
    sub: '100ml  ·  Made in Korea',
    addToCart: 'Add to Cart',
    badgeLabel: 'Snail Mucin',
    reviews: '2,847 reviews',
  },
  es: {
    eyebrow: 'Belleza Coreana, Curada para Ti',
    line1: 'Auténtico',
    line2: 'K-Beauty',
    line3: 'para Cada Tipo de Piel',
    body: 'Directo desde Corea del Sur. Ingredientes reales. Resultados visibles. Envío desde Estados Unidos.',
    shopNow: 'Comprar Ahora',
    quiz: 'Test de Piel',
    trust1a: '100%', trust1b: 'Auténtico',
    trust2a: 'Envío', trust2b: 'desde USA',
    trust3a: '30 Días', trust3b: 'Devoluciones',
    bestseller: '★  Más Vendido',
    brand: 'COSRX',
    name: 'Esencia Avanzada de Mucina de Caracol 96',
    sub: '100ml  ·  Hecho en Corea',
    addToCart: 'Añadir al Carrito',
    badgeLabel: 'Mucina de Caracol',
    reviews: '2,847 reseñas',
  },
}

export default function Hero({ lang = 'en' }) {
  const l = t[lang]
  return (
    <section className="hero">
      <div>
        <div className="hero-eyebrow">
          <span></span>
          <p>{l.eyebrow}</p>
        </div>
        <h1>
          <span className="line1">{l.line1}</span>
          <span className="line2">{l.line2}</span>
          <span className="line3">{l.line3}</span>
        </h1>
        <div className="hero-korean">
          <span>해미</span>
          <div></div>
        </div>
        <p className="hero-body">{l.body}</p>
        <div className="hero-btns">
          <button className="btn-primary">{l.shopNow}</button>
          <button className="btn-outline">{l.quiz}</button>
        </div>
        <div className="trust-row">
          <div className="trust-item">
            <div className="trust-icon">✦</div>
            <div className="trust-line1">{l.trust1a}</div>
            <div className="trust-line2">{l.trust1b}</div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">✦</div>
            <div className="trust-line1">{l.trust2a}</div>
            <div className="trust-line2">{l.trust2b}</div>
          </div>
          <div className="trust-item">
            <div className="trust-icon">✦</div>
            <div className="trust-line1">{l.trust3a}</div>
            <div className="trust-line2">{l.trust3b}</div>
          </div>
        </div>
      </div>

      <div style={{ position: 'relative' }}>
        <div className="hero-card">
          <div style={{ position: 'absolute', top: '14px', left: '14px', width: '30px', height: '30px', borderTop: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' }}></div>
          <div style={{ position: 'absolute', top: '14px', right: '14px', width: '30px', height: '30px', borderTop: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' }}></div>
          <div style={{ position: 'absolute', bottom: '14px', left: '14px', width: '30px', height: '30px', borderBottom: '2px solid #C9A84C', borderLeft: '2px solid #C9A84C' }}></div>
          <div style={{ position: 'absolute', bottom: '14px', right: '14px', width: '30px', height: '30px', borderBottom: '2px solid #C9A84C', borderRight: '2px solid #C9A84C' }}></div>
          <div className="bestseller-badge">{l.bestseller}</div>
          <div className="product-img-circle">
            <div style={{ fontSize: '80px' }}>🧴</div>
            <div className="snail-badge">🐌</div>
          </div>
          <div className="card-brand">{l.brand}</div>
          <div className="card-name">{l.name}</div>
          <div className="card-sub">{l.sub}</div>
          <div className="card-price">
            <span className="price-now">$24.99</span>
            <span className="price-old">$32.00</span>
          </div>
          <button className="card-btn">{l.addToCart}</button>
        </div>
        <div className="float-badge-1">
          <div className="big">96%</div>
          <div className="sm">{l.badgeLabel}</div>
        </div>
        <div className="float-badge-2">
          <div className="stars">★★★★★</div>
          <div className="rev-count">{l.reviews}</div>
        </div>
      </div>
    </section>
  )
}
