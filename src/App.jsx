import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import SiteAnimations from './components/shared/SiteAnimations'
import FloatingCallButton from './components/shared/FloatingCallButton'
import Home from './components/page/Home'
import About from './components/page/About'
import Services from './components/page/Services'
import Industries from './components/page/Industries'
import HowItWorks from './components/page/HowItWorks'
import Projects from './components/page/Projects'
import Insights from './components/page/Insights'
import FAQ from './components/page/FAQ'
import Contact from './components/page/Contact'
import Privacy from './components/page/Privacy'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <SiteAnimations />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industries" element={<Industries />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/insights" element={<Insights />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
        </Routes>
      </main>
      <Footer />
      <FloatingCallButton />
    </BrowserRouter>
  )
}
