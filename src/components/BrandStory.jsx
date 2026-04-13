const t = {
  en: {
    eyebrow: 'Our Story',
    title1: 'Korean Beauty,',
    title2: 'Curated with Heart',
    body1: 'HAEMI (해미) means "to do beautifully" in Korean — and that\'s exactly what we believe skincare should do for you.',
    body2: 'Every product is carefully selected, tested, and imported directly from South Korea with authenticity guaranteed.',
    body3: 'We curate the best K-beauty has to offer — authentic, effective, and accessible for every skin type worldwide.',
    cta: 'Learn Our Story →',
    photo: '[Your Photo Here]',
    quote: '"Real K-Beauty for Every Skin Type"',
  },
  es: {
    eyebrow: 'Nuestra Historia',
    title1: 'Belleza Coreana,',
    title2: 'Curada con Corazón',
    body1: 'HAEMI (해미) significa "hacer bellamente" en coreano — y eso es exactamente lo que creemos que el cuidado de la piel debe hacer por ti.',
    body2: 'Cada producto es cuidadosamente seleccionado, probado e importado directamente de Corea del Sur con autenticidad garantizada.',
    body3: 'Curamos lo mejor que el K-beauty tiene para ofrecer — auténtico, efectivo y accesible para cada tipo de piel en todo el mundo.',
    cta: 'Conoce Nuestra Historia →',
    photo: '[Tu Foto Aquí]',
    quote: '"K-Beauty Real para Cada Tipo de Piel"',
  },
}

export default function BrandStory({ lang = 'en' }) {
  const l = t[lang]
  return (
    <section className="brand-story">
      <div className="story-photo">
        <div style={{ fontSize: '120px' }}>👩</div>
        <p>{l.photo}</p>
        <div className="story-quote"><p>{l.quote}</p></div>
      </div>
      <div className="story">
        <div className="story-eyebrow"><span></span><p>{l.eyebrow}</p></div>
        <h2>{l.title1}<br />{l.title2}</h2>
        <div className="story-rule"></div>
        <p className="story-body">{l.body1}</p>
        <p className="story-body">{l.body2}</p>
        <p className="story-body">{l.body3}</p>
        <button className="btn-gold-outline">{l.cta}</button>
      </div>
    </section>
  )
}
