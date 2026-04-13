import { useState } from 'react'

const t = {
  en: {
    label: '✦   Collections   ✦',
    title: 'Find Your Perfect Products',
    sub: 'Browse by product type or by your skin concern',
    byProduct: 'By Product Type',
    byConcern: 'By Skin Concern',
    shopAll: 'Shop All →',
    products: [
      { step: 'Step 1', emoji: '🧴', name: 'Cleansers', sub: 'Oil & Foam Cleansers · Balms · Micellar', color: '#1B7A78', bg: '#E6F4F4' },
      { step: 'Step 2', emoji: '💦', name: 'Toners & Essences', sub: 'Hydrating · Exfoliating · Essence · Mist', color: '#4AABAA', bg: '#E0F5F5' },
      { step: 'Step 3', emoji: '✨', name: 'Serums & Ampoules', sub: 'Brightening · Anti-Aging · Acne · PDRN', color: '#7B5EA7', bg: '#EDE9FE' },
      { step: 'Step 4', emoji: '🌙', name: 'Moisturizers', sub: 'Gel Cream · Rich Cream · Sleeping Mask', color: '#C9A84C', bg: '#FBF4E3' },
      { step: 'Step 5', emoji: '👁️', name: 'Eye Care', sub: 'Eye Cream · Patches · Eye Serum', color: '#C47B5A', bg: '#FEF0E8' },
      { step: 'Step 6', emoji: '🎭', name: 'Masks', sub: 'Sheet · Hydrogel · Bubble · Clay', color: '#E8385A', bg: '#FEE8EC' },
      { step: 'Step 7', emoji: '☀️', name: 'Sunscreen SPF', sub: 'SPF 50+ · Sun Serum · Tinted · Mineral', color: '#C4975A', bg: '#FFF3E0' },
      { step: 'Extra', emoji: '💄', name: 'Lip Care', sub: 'Lip Mask · Sleeping Mask · Tint · Balm', color: '#B5456B', bg: '#FCE4EC' },
    ],
    concerns: [
      { step: 'Concern', emoji: '🌟', name: 'Dark Spots', sub: 'Brightening · Vitamin C · Niacinamide', color: '#C9A84C', bg: '#FBF4E3' },
      { step: 'Concern', emoji: '💧', name: 'Hydration', sub: 'Dry Skin · Plumping · Barrier Repair', color: '#4AABAA', bg: '#E0F5F5' },
      { step: 'Concern', emoji: '🔴', name: 'Acne', sub: 'Blemishes · Breakouts · Pore Control', color: '#E8385A', bg: '#FEE8EC' },
      { step: 'Concern', emoji: '✨', name: 'Anti-Aging', sub: 'Fine Lines · Firming · PDRN', color: '#7B5EA7', bg: '#EDE9FE' },
      { step: 'Concern', emoji: '🌿', name: 'Sensitivity', sub: 'Redness · Calming · Centella', color: '#1B7A78', bg: '#E6F4F4' },
      { step: 'Concern', emoji: '🎯', name: 'Pores', sub: 'Minimizing · Control · Clarifying', color: '#C47B5A', bg: '#FEF0E8' },
      { step: 'Concern', emoji: '🌙', name: 'Dullness', sub: 'Glow · Radiance · Vitamin', color: '#C4975A', bg: '#FFF3E0' },
      { step: 'Concern', emoji: '🛡️', name: 'Sun Damage', sub: 'UV Repair · Protection · Recovery', color: '#B5456B', bg: '#FCE4EC' },
    ],
  },
  es: {
    label: '✦   Colecciones   ✦',
    title: 'Encuentra Tus Productos Perfectos',
    sub: 'Navega por tipo de producto o por tu preocupación',
    byProduct: 'Por Tipo de Producto',
    byConcern: 'Por Preocupación',
    shopAll: 'Ver Todo →',
    products: [
      { step: 'Paso 1', emoji: '🧴', name: 'Limpiadores', sub: 'Aceite y Espuma · Bálsamos · Micelar', color: '#1B7A78', bg: '#E6F4F4' },
      { step: 'Paso 2', emoji: '💦', name: 'Tónicos y Esencias', sub: 'Hidratante · Exfoliante · Esencia · Mist', color: '#4AABAA', bg: '#E0F5F5' },
      { step: 'Paso 3', emoji: '✨', name: 'Sérums y Ampollas', sub: 'Iluminador · Anti-Edad · Acné · PDRN', color: '#7B5EA7', bg: '#EDE9FE' },
      { step: 'Paso 4', emoji: '🌙', name: 'Hidratantes', sub: 'Gel Crema · Crema Rica · Mascarilla de Noche', color: '#C9A84C', bg: '#FBF4E3' },
      { step: 'Paso 5', emoji: '👁️', name: 'Contorno de Ojos', sub: 'Crema · Parches · Sérum de Ojos', color: '#C47B5A', bg: '#FEF0E8' },
      { step: 'Paso 6', emoji: '🎭', name: 'Mascarillas', sub: 'Sheet · Hidrogel · Burbuja · Arcilla', color: '#E8385A', bg: '#FEE8EC' },
      { step: 'Paso 7', emoji: '☀️', name: 'Protector Solar SPF', sub: 'SPF 50+ · Sérum Solar · Con Color · Mineral', color: '#C4975A', bg: '#FFF3E0' },
      { step: 'Extra', emoji: '💄', name: 'Cuidado Labial', sub: 'Mascarilla · De Noche · Tinte · Bálsamo', color: '#B5456B', bg: '#FCE4EC' },
    ],
    concerns: [
      { step: 'Preocupación', emoji: '🌟', name: 'Manchas Oscuras', sub: 'Iluminador · Vitamina C · Niacinamida', color: '#C9A84C', bg: '#FBF4E3' },
      { step: 'Preocupación', emoji: '💧', name: 'Hidratación', sub: 'Piel Seca · Rellenador · Barrera', color: '#4AABAA', bg: '#E0F5F5' },
      { step: 'Preocupación', emoji: '🔴', name: 'Acné', sub: 'Imperfecciones · Brotes · Control de Poros', color: '#E8385A', bg: '#FEE8EC' },
      { step: 'Preocupación', emoji: '✨', name: 'Anti-Edad', sub: 'Líneas Finas · Firmeza · PDRN', color: '#7B5EA7', bg: '#EDE9FE' },
      { step: 'Preocupación', emoji: '🌿', name: 'Sensibilidad', sub: 'Rojez · Calmante · Centella', color: '#1B7A78', bg: '#E6F4F4' },
      { step: 'Preocupación', emoji: '🎯', name: 'Poros', sub: 'Minimizar · Control · Clarificador', color: '#C47B5A', bg: '#FEF0E8' },
      { step: 'Preocupación', emoji: '🌙', name: 'Opacidad', sub: 'Brillo · Luminosidad · Vitamina', color: '#C4975A', bg: '#FFF3E0' },
      { step: 'Preocupación', emoji: '🛡️', name: 'Daño Solar', sub: 'Reparación UV · Protección · Recuperación', color: '#B5456B', bg: '#FCE4EC' },
    ],
  },
}

export default function ShopCategories({ lang = 'en' }) {
  const [mode, setMode] = useState('product')
  const l = t[lang]
  const items = mode === 'product' ? l.products : l.concerns

  return (
    <section className="categories">
      <div className="section-label"><span>{l.label}</span></div>
      <h2>{l.title}</h2>
      <div className="gold-rule"></div>
      <p className="section-sub">{l.sub}</p>
      <div className="toggle-wrap">
        <div className="toggle">
          <button
            className={`toggle-btn ${mode === 'product' ? 'active' : ''}`}
            onClick={() => setMode('product')}
          >
            {l.byProduct}
          </button>
          <button
            className={`toggle-btn ${mode === 'concern' ? 'active' : ''}`}
            onClick={() => setMode('concern')}
          >
            {l.byConcern}
          </button>
        </div>
      </div>
      <div className="cat-grid">
        {items.map((c, i) => (
          <div key={i} className="cat-card" style={{ background: c.bg, borderColor: `${c.color}22` }}>
            <span className="cat-step" style={{ color: c.color }}>{c.step}</span>
            <div className="cat-emoji">{c.emoji}</div>
            <div className="cat-name" style={{ color: c.color }}>{c.name}</div>
            <div className="cat-sub">{c.sub}</div>
            <div className="cat-link" style={{ color: c.color }}>{l.shopAll}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
