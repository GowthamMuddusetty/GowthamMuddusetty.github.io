import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useEffect } from 'react'
import Backdrop from './components/layout/Backdrop'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Experience from './pages/Experience'
import Projects from './pages/Projects'
import Contact from './pages/Contact'

const pageMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.2, 0.8, 0.2, 1] as [number, number, number, number] } },
  exit: { opacity: 0, y: -14, transition: { duration: 0.25 } },
}

function Page({ children }: { children: React.ReactNode }) {
  return <motion.div variants={pageMotion} initial="initial" animate="animate" exit="exit">{children}</motion.div>
}

export default function App() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <>
      <Backdrop />
      <div className="min-h-screen flex flex-col">
        <div className="px-6 pt-4">
          <Navbar />
        </div>
        <main className="flex-1 max-w-6xl w-full mx-auto px-6">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Page><Home /></Page>} />
              <Route path="/about" element={<Page><About /></Page>} />
              <Route path="/experience" element={<Page><Experience /></Page>} />
              <Route path="/projects" element={<Page><Projects /></Page>} />
              <Route path="/contact" element={<Page><Contact /></Page>} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </>
  )
}
