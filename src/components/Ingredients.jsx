import { useState } from 'react'

const t = {
  en: {
    label: '✦   K-Beauty Science   ✦',
    title: 'Ingredients That Work',
    cta: 'Shop Products →',
    tabs: [
      {
        key: 'snail',
        tab: '🐌   Snail Mucin',
        emoji: '🐌',
        name: 'Snail Mucin',
        korean: '달팽이 점액',
        body: 'The iconic K-beauty ingredient with 96% concentration. Repairs, hydrates, and brightens your skin while you sleep. Proven in Korea for decades — now available for every skin type worldwide.',
      },
      {
        key: 'centella',
        tab: '🌿   Centella Asiatica',
        emoji: '🌿',
        name: 'Centella Asiatica',
        korean: '병풀',
        body: 'A calming botanical famous for soothing redness and strengthening the skin barrier. Rich in antioxidants and perfect for sensitive or reactive skin.',
      },
      {
        key: 'pdrn',
        tab: '✨   PDRN',
        emoji: '✨',
        name: 'PDRN',
        korean: '피디알엔',
        body: 'The next-gen K-beauty powerhouse. Supports cell regeneration, firms the skin, and reduces fine lines — a favorite among Korean dermatologists.',
      },
      {
        key: 'niacinamide',
        tab: '💫   Niacinamide',
        emoji: '💫',
        name: 'Niacinamide',
        korean: '나이아신아마이드',
        body: 'The multitasking Vitamin B3. Brightens dark spots, refines pores, balances oil, and strengthens your skin barrier with visible results.',
      },
    ],
  },
  es: {
    label: '✦   Ciencia K-Beauty   ✦',
    title: 'Ingredientes Que Funcionan',
    cta: 'Ver Productos →',
    tabs: [
      {
        key: 'snail',
        tab: '🐌   Mucina de Caracol',
        emoji: '🐌',
        name: 'Mucina de Caracol',
        korean: '달팽이 점액',
        body: 'El ingrediente icónico del K-beauty con 96% de concentración. Repara, hidrata e ilumina tu piel mientras duermes. Probado en Corea durante décadas — ahora disponible para cada tipo de piel en todo el mundo.',
      },
      {
        key: 'centella',
        tab: '🌿   Centella Asiática',
        emoji: '🌿',
        name: 'Centella Asiática',
        korean: '병풀',
        body: 'Un botánico calmante famoso por reducir el enrojecimiento y fortalecer la barrera cutánea. Rico en antioxidantes y perfecto para pieles sensibles o reactivas.',
      },
      {
        key: 'pdrn',
        tab: '✨   PDRN',
        emoji: '✨',
        name: 'PDRN',
        korean: '피디알엔',
        body: 'La nueva generación de K-beauty. Apoya la regeneración celular, reafirma la piel y reduce las líneas finas — un favorito entre los dermatólogos coreanos.',
      },
      {
        key: 'niacinamide',
        tab: '💫   Niacinamida',
        emoji: '💫',
        name: 'Niacinamida',
        korean: '나이아신아마이드',
        body: 'La vitamina B3 multitarea. Ilumina las manchas oscuras, refina los poros, equilibra el aceite y fortalece tu barrera cutánea con resultados visibles.',
      },
    ],
  },
}

export default function Ingredients({ lang = 'en' }) {
  const [active, setActive] = useState('snail')
  const l = t[lang]
  const current = l.tabs.find(t => t.key === active) || l.tabs[0]

  return (
    <section className="ingredients">
      <div className="section-label"><span>{l.label}</span></div>
      <h2>{l.title}</h2>
      <div className="gold-rule"></div>
      <div className="ing-tabs">
        {l.tabs.map(tab => (
          <button
            key={tab.key}
            className={`ing-tab ${active === tab.key ? 'active' : ''}`}
            onClick={() => setActive(tab.key)}
            style={tab.key === 'pdrn' && active !== tab.key ? { borderColor: '#C9A84C', color: '#C9A84C' } : {}}
          >
            {tab.tab}
          </button>
        ))}
      </div>
      <div className="ing-content">
        <div className="ing-left">
          <div style={{ fontSize: '100px', marginBottom: '16px' }}>{current.emoji}</div>
          <div className="ing-name">{current.name}</div>
          <div className="ing-korean">{current.korean}</div>
        </div>
        <div>
          <p className="ing-body">{current.body}</p>
          <button className="btn-ing">{l.cta}</button>
        </div>
      </div>
    </section>
  )
}
