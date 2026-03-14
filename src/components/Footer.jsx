function Footer() {
  return (
    <footer style={{ background:'#E8D5C0', borderTop:'1px solid rgba(30, 58, 138, 0.15)', fontFamily:"'Space Grotesk', sans-serif" }}>
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand */}
        <div>
          <div className="font-black text-2xl mb-3" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E3A8A' }}>
            PURE<span style={{ color:'#1E40AF' }}>NEST</span>
          </div>
          <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>
            Premium bulk eggs supplied fresh to bakeries, food chains & vendors across Pakistan.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest mb-4" style={{ color:'#8B7355' }}>Navigate</h3>
          <div className="flex flex-col gap-3">
            <a href="/" className="text-sm hover:text-opacity-100 transition" style={{ color:'#6B5744' }}>Home</a>
            <a href="/about" className="text-sm hover:text-opacity-100 transition" style={{ color:'#6B5744' }}>About Us</a>
            <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer" className="text-sm hover:text-opacity-100 transition" style={{ color:'#6B5744' }}>Order via WhatsApp</a>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-sm uppercase tracking-widest mb-4" style={{ color:'#8B7355' }}>Get In Touch</h3>
          <div className="flex flex-col gap-3 text-sm" style={{ color:'#6B5744' }}>
            <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer" className="hover:text-opacity-100 transition">💬 WhatsApp: 0309 0786132</a>
            <a href="https://instagram.com/purenesteggs" target="_blank" rel="noopener noreferrer" className="hover:text-opacity-100 transition">📸 @purenesteggs</a>
            <span>📍 Lahore, Pakistan</span>
          </div>
        </div>
      </div>

      <div className="border-t px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-2 text-xs" style={{ borderColor:'rgba(30, 58, 138, 0.15)', color:'#8B7355' }}>
        <span>© 2025 PureNest Eggs. All rights reserved.</span>
        <span>Made with 🥚 in Lahore</span>
      </div>
    </footer>
  )
}

export default Footer