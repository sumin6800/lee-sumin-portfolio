import { useEffect, useState } from 'react'
import { About } from './components/About/About'
import { Contact } from './components/Contact/Contact'
import { Header } from './components/Header/Header'
import { Hero } from './components/Hero/Hero'
import { Works } from './components/Works/Works'

export default function App() {
  const [ready, setReady] = useState(false)

  // Page transition: wait for fonts so the type-driven layout doesn't jump, then fade in.
  useEffect(() => {
    let done = false
    const go = () => {
      if (done) return
      done = true
      requestAnimationFrame(() => setReady(true))
    }
    document.fonts?.ready.then(go)
    const t = window.setTimeout(go, 1200) // safety net
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className={`page ${ready ? 'is-ready' : ''}`}>
      <a className="skip-link mono" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Works />
        <Contact />
      </main>
    </div>
  )
}
