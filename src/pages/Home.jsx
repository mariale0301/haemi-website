import { useState } from 'react'
import AnnouncementBar from '../components/AnnouncementBar'
import Header from '../components/Header'
import Hero from '../components/Hero'
import ShopCategories from '../components/ShopCategories'
import Bestsellers from '../components/Bestsellers'
import BrandStory from '../components/BrandStory'
import Ingredients from '../components/Ingredients'
import Reviews from '../components/Reviews'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'

export default function Home() {
  const [lang, setLang] = useState('en')
  return (
    <>
      <AnnouncementBar lang={lang} />
      <Header lang={lang} onLangChange={setLang} />
      <Hero lang={lang} />
      <ShopCategories lang={lang} />
      <Bestsellers lang={lang} />
      <BrandStory lang={lang} />
      <Ingredients lang={lang} />
      <Reviews lang={lang} />
      <Newsletter lang={lang} />
      <Footer lang={lang} />
    </>
  )
}
