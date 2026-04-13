const t = {
  en: 'Free shipping on orders over $35\u00a0\u00a0✦\u00a0\u00a0Authentic Korean Skincare\u00a0\u00a0✦\u00a0\u00a0New arrivals from Korea every week',
  es: 'Envío gratis en pedidos superiores a $35\u00a0\u00a0✦\u00a0\u00a0Skincare Coreano Auténtico\u00a0\u00a0✦\u00a0\u00a0Nuevos productos de Corea cada semana',
}

export default function AnnouncementBar({ lang = 'en' }) {
  return (
    <div className="bar">
      ✦&nbsp;&nbsp;{t[lang]}&nbsp;&nbsp;✦
    </div>
  )
}
