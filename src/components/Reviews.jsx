const t = {
  en: {
    label: '✦   Community Love   ✦',
    title: 'Real Results. Real People.',
    reviews: [
      {
        emoji: '🌟',
        text: '"I struggled with dark spots for years. HAEMI changed my skin completely. Real results in just 4 weeks!"',
        name: 'Maria G.',
        loc: 'Miami, FL',
        prod: 'COSRX Snail Mucin',
      },
      {
        emoji: '☀️',
        text: '"Finally a K-beauty store I can trust! Authentic products, fast shipping from the USA, and amazing customer service."',
        name: 'Ana P.',
        loc: 'Los Angeles, CA',
        prod: 'Beauty of Joseon',
      },
      {
        emoji: '🌿',
        text: '"The Anua cleansing oil is incredible. My skin has never looked this good. Pores are smaller and my complexion glows!"',
        name: 'James K.',
        loc: 'New York, NY',
        prod: 'Anua Cleansing Oil',
      },
    ],
  },
  es: {
    label: '✦   Amor de la Comunidad   ✦',
    title: 'Resultados Reales. Gente Real.',
    reviews: [
      {
        emoji: '🌟',
        text: '"Luché con manchas oscuras durante años. HAEMI cambió mi piel por completo. ¡Resultados reales en solo 4 semanas!"',
        name: 'Maria G.',
        loc: 'Miami, FL',
        prod: 'COSRX Mucina de Caracol',
      },
      {
        emoji: '☀️',
        text: '"¡Por fin una tienda K-beauty en la que puedo confiar! Productos auténticos, envío rápido desde EE.UU. y un servicio al cliente increíble."',
        name: 'Ana P.',
        loc: 'Los Angeles, CA',
        prod: 'Beauty of Joseon',
      },
      {
        emoji: '🌿',
        text: '"El aceite limpiador de Anua es increíble. Mi piel nunca se ha visto tan bien. ¡Los poros son más pequeños y mi tez brilla!"',
        name: 'James K.',
        loc: 'New York, NY',
        prod: 'Aceite Limpiador Anua',
      },
    ],
  },
}

export default function Reviews({ lang = 'en' }) {
  const l = t[lang]
  return (
    <section className="reviews">
      <div className="section-label"><span>{l.label}</span></div>
      <h2>{l.title}</h2>
      <div className="gold-rule"></div>
      <div className="rev-grid">
        {l.reviews.map((r, i) => (
          <div key={i} className="rev-card">
            <div className="rev-emoji">{r.emoji}</div>
            <div className="rev-stars">★★★★★</div>
            <p className="rev-text">{r.text}</p>
            <div className="rev-footer">
              <div>
                <div className="rev-name">{r.name}</div>
                <div className="rev-loc">{r.loc}</div>
              </div>
              <div className="rev-prod">{r.prod}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
