import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{ background: 'rgba(245, 230, 211, 0.95)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(30, 58, 138, 0.15)', fontFamily: "'Space Grotesk', sans-serif" }}
      className="sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <motion.span style={{ display:'inline-block' }}>🥚</motion.span>
          <span className="font-black text-lg" style={{ fontFamily:"'Unbounded', sans-serif", letterSpacing:'-0.02em', color:'#1E3A8A' }}>
            PURE<span style={{ color:'#1E40AF' }}>NEST</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          <Link to="/" className="text-sm font-semibold hover:text-opacity-100 transition" style={{ color:'#6B5744' }}>Home</Link>
          <Link to="/about" className="text-sm font-semibold hover:text-opacity-100 transition" style={{ color:'#6B5744' }}>About Us</Link>
          <a
            href="https://wa.me/923090786132"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold px-5 py-2.5 rounded-full text-sm"
            style={{ background:'#FBBF24', color:'#1E3A8A' }}
          >
            Order Now 🥚
          </a>
        </div>

        {/* Mobile button */}
        <button className="md:hidden font-bold text-xl" style={{ color:'#1E40AF' }} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-4" style={{ borderTop:'1px solid rgba(30, 58, 138, 0.15)' }}>
          <Link to="/" className="text-sm font-semibold pt-4" style={{ color:'#6B5744' }} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/about" className="text-sm font-semibold" style={{ color:'#6B5744' }} onClick={() => setMenuOpen(false)}>About Us</Link>
          <a
            href="https://wa.me/923090786132"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold px-5 py-3 rounded-full text-sm text-center"
            style={{ background:'#FBBF24', color:'#1E3A8A' }}
            onClick={() => setMenuOpen(false)}
          >
            Order Now 🥚
          </a>
        </div>
      )}
    </nav>
  )
}

export default Navbar