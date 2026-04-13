const t = {
  en: {
    label: '✦   Join HAEMI   ✦',
    title: 'Get 10% Off Your First Order',
    sub: 'Exclusive K-beauty tips, new arrivals, and special deals delivered to your inbox.',
    placeholder: 'Your email address...',
    button: 'Get 10% Off',
  },
  es: {
    label: '✦   Únete a HAEMI   ✦',
    title: 'Obtén 10% de Descuento en Tu Primer Pedido',
    sub: 'Consejos exclusivos de K-beauty, novedades y ofertas especiales entregadas a tu bandeja de entrada.',
    placeholder: 'Tu correo electrónico...',
    button: 'Obtener 10%',
  },
}

export default function Newsletter({ lang = 'en' }) {
  const l = t[lang]
  return (
    <section className="newsletter">
      <div className="section-label" style={{ '--gold': 'rgba(255,255,255,.5)' }}>
        <span style={{ color: 'rgba(255,255,255,.7)' }}>{l.label}</span>
      </div>
      <h2>{l.title}</h2>
      <p>{l.sub}</p>
      <div className="email-form">
        <input type="email" placeholder={l.placeholder} />
        <button>{l.button}</button>
      </div>
    </section>
  )
}
