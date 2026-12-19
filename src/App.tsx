import { useEffect } from "react"
import { Routes, Route, useLocation } from "react-router"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Projects from "./pages/Projects"

function App() {
  const { pathname, hash } = useLocation()

  // Runs after every page change:
  // - "/#skills" style links scroll to that section once it exists
  // - otherwise, start the new page at the top
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return (
    <div className="min-h-screen bg-[#0B1728] text-[#F8FAFC]">
      {/* Navbar and Footer appear on every page */}
      <Navbar />

      {/* Routes shows whichever page matches the current URL */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>

      <Footer />
    </div>
  )
}

export default App
