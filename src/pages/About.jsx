import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

function FloatingEggs() {
  const eggs = [
    { top:'8%',  left:'2%',  size:'2.5rem', duration:4,   delay:0 },
    { top:'15%', right:'4%', size:'3rem',   duration:5,   delay:0.5 },
    { top:'30%', left:'5%',  size:'2rem',   duration:3.5, delay:1 },
    { top:'45%', right:'3%', size:'2.8rem', duration:6,   delay:0.3 },
    { top:'60%', left:'3%',  size:'3rem',   duration:4.5, delay:1.5 },
    { top:'72%', right:'6%', size:'2.2rem', duration:3.8, delay:0.8 },
    { top:'85%', left:'7%',  size:'2.6rem', duration:5,   delay:0.4 },
    { top:'90%', right:'2%', size:'3.2rem', duration:4,   delay:1.1 },
  ]
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {eggs.map((egg, i) => (
        <motion.span key={i} className="absolute select-none"
          style={{ 
            top:egg.top, 
            left:egg.left, 
            right:egg.right, 
            fontSize:egg.size, 
            opacity:0.1,
            filter: 'sepia(0.8) saturate(2.5) hue-rotate(-10deg) brightness(1.1)',
            textShadow: '0 0 20px rgba(251, 191, 36, 0.4), 0 0 40px rgba(217, 119, 6, 0.3)'
          }}
          animate={{ y:[0,-22,0], rotate:[0, i%2===0?12:-12, 0], opacity:[0.08,0.15,0.08] }}
          transition={{ duration:egg.duration, repeat:Infinity, ease:'easeInOut', delay:egg.delay }}
        >🥚</motion.span>
      ))}
    </div>
  )
}

export default function About() {
  return (
    <div style={{ background:'#F5E6D3', color:'#2C1810', fontFamily:"'Space Grotesk', sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Unbounded:wght@400;700;900&display=swap');`}</style>

      <FloatingEggs />

      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex flex-col justify-center px-6 md:px-16 pt-20 pb-10 overflow-hidden z-10">
        <motion.div animate={{ scale:[1,1.3,1], opacity:[0.2,0.5,0.2] }} transition={{ duration:8, repeat:Infinity }}
          className="absolute top-[-150px] right-[-100px] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle, rgba(30, 64, 175, 0.12) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto w-full">
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-[0.2em] mb-8"
            style={{ background:'rgba(30, 64, 175, 0.22)', border:'2px solid rgba(30, 64, 175, 0.5)', color:'#1E40AF' }}
          >
            🥚 Our Story
          </motion.div>

          <motion.h1 variants={fadeUp} initial="hidden" animate="visible" custom={1}
            className="font-black leading-none mb-6"
            style={{ fontSize:'clamp(3.5rem,10vw,9rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}
          >
            ABOUT<br />
            <span style={{ WebkitTextStroke:'3px #1E40AF', color:'transparent' }}>PURE</span>
            <span style={{ color:'#F59E0B' }}>NEST.</span>
          </motion.h1>

          <motion.p variants={fadeUp} initial="hidden" animate="visible" custom={2}
            className="max-w-xl text-lg leading-relaxed"
            style={{ color:'#6B5744' }}
          >
            We started with one mission — make sure Pakistan's best bakeries and food businesses never run out of quality eggs.
          </motion.p>
        </div>
      </section>

      {/* ── WHY QUALITY MATTERS ── */}
      <section className="py-24 px-6 md:px-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} className="mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color:'#F59E0B' }}>The Foundation</span>
            <h2 className="font-black mt-2 leading-none" style={{ fontSize:'clamp(2rem,5vw,4.5rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
              EGG QUALITY<br /><span style={{ color:'#F59E0B' }}>CHANGES</span><br />EVERYTHING.
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={0}
              className="p-8 rounded-2xl" style={{ background:'rgba(30, 64, 175, 0.2)', border:'2px solid rgba(30, 64, 175, 0.5)' }}
            >
              <div className="text-4xl mb-5">🎂</div>
              <h3 className="font-black text-xl mb-3" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E40AF' }}>For Bakeries</h3>
              <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>
                A cake is only as good as its eggs. Pakistani bakeries trust PureNest because our eggs deliver consistent yolk color, perfect binding, and rich flavor — batch after batch. No surprises, ever.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={1}
              className="p-8 rounded-2xl" style={{ background:'rgba(251, 191, 36, 0.25)', border:'2px solid rgba(251, 191, 36, 0.6)' }}
            >
              <div className="text-4xl mb-5">🍔</div>
              <h3 className="font-black text-xl mb-3" style={{ fontFamily:"'Unbounded', sans-serif", color:'#F59E0B' }}>For Food Chains</h3>
              <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>
                High-volume kitchens need reliability. Our graded, inspected eggs arrive fresh daily — so your menu stays consistent and your customers keep coming back.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHO WE SERVE ── */}
      <section className="py-24 px-6 md:px-16 relative z-10" style={{ background:'rgba(30, 58, 138, 0.08)' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color:'#1E40AF' }}>Our Customers</span>
            <h2 className="font-black mt-2" style={{ fontSize:'clamp(2rem,5vw,4.5rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
              WHO WE<br /><span className="text-stroke" style={{ WebkitTextStroke:'3px #1E40AF', color:'transparent' }}>SUPPLY.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon:'🥐', title:'Bakeries', desc:'From small local bakeries to large chains — we supply wholesale eggs at unbeatable rates, delivered fresh every morning.', color:'#D97706' },
              { icon:'🍔', title:'Food Chains & Restaurants', desc:'Big kitchens need big reliability. We handle bulk wholesale orders for food chains and restaurants across Lahore.', color:'#F59E0B' },
              { icon:'🛍️', title:'Supermarkets & Retail', desc:'Can\'t buy wholesale? No problem. Find our small-batch dozen servings stocked at select supermarkets and bakeries near you.', color:'#1E40AF' },
            ].map((item, i) => (
              <motion.div key={item.title}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={i*0.2}
                whileHover={{ y:-6 }}
                className="p-8 rounded-2xl transition-all duration-300"
                style={{ background:'rgba(30, 58, 138, 0.12)', border:`2px solid ${item.color}50` }}
              >
                <div className="text-5xl mb-5">{item.icon}</div>
                <h3 className="font-black text-xl mb-3" style={{ fontFamily:"'Unbounded', sans-serif", color:item.color }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHOLESALE HIGHLIGHT ── */}
      <section className="py-24 px-6 md:px-16 relative z-10 overflow-hidden">
        <motion.div animate={{ scale:[1,1.2,1] }} transition={{ duration:8, repeat:Infinity }}
          className="absolute top-0 left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, transparent 70%)' }} />

        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }}>
              <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color:'#D97706' }}>Wholesale First</span>
              <h2 className="font-black mt-2 leading-none mb-6" style={{ fontSize:'clamp(2rem,5vw,4rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
                BULK RATES.<br /><span style={{ color:'#D97706' }}>ZERO</span><br />COMPROMISE.
              </h2>
              <p className="text-sm leading-relaxed mb-4" style={{ color:'#6B5744' }}>
                Our wholesale model is built for vendors and businesses that need volume. Whether you need 10 trays or 1,000 — our pricing scales with you.
              </p>
              <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>
                And for end consumers, our eggs are available in retail-friendly dozens at supermarkets and bakeries — so everyone gets access to PureNest quality.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={1}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label:'Wholesale', value:'Bulk rates for vendors', icon:'📦', color:'#1E40AF' },
                { label:'Retail Dozens', value:'Available at stores', icon:'🛍️', color:'#F59E0B' },
                { label:'Daily Fresh', value:'Delivered every morning', icon:'🌅', color:'#D97706' },
                { label:'Graded', value:'Every egg inspected', icon:'✅', color:'#1E40AF' },
              ].map((item, i) => (
                <motion.div key={item.label} whileHover={{ scale:1.04 }}
                  className="p-5 rounded-2xl" style={{ background:'rgba(30, 58, 138, 0.12)', border:`2px solid ${item.color}50` }}
                >
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <div className="font-black text-sm mb-1" style={{ fontFamily:"'Unbounded', sans-serif", color:item.color }}>{item.label}</div>
                  <div className="text-xs" style={{ color:'#8B7355' }}>{item.value}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── INSTAGRAM CTA ── */}
      <section className="py-20 px-6 md:px-16 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }}
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{ background:'linear-gradient(135deg, rgba(30, 64, 175, 0.18), rgba(251, 191, 36, 0.18))', border:'2px solid rgba(30, 58, 138, 0.4)' }}
          >
            <div className="text-5xl mb-4">📸</div>
            <h2 className="font-black mb-3" style={{ fontSize:'clamp(1.5rem,4vw,3rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
              FOLLOW US ON<br /><span style={{ color:'#F59E0B' }}>INSTAGRAM.</span>
            </h2>
            <p className="text-sm mb-8" style={{ color:'#6B5744' }}>Stay updated with our latest offers, products & more.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                <a href="https://instagram.com/purenesteggs" target="_blank" rel="noopener noreferrer"
                  className="inline-block font-black px-10 py-4 rounded-full"
                  style={{ background:'linear-gradient(135deg, #D97706, #F59E0B)', color:'#fff', fontFamily:"'Unbounded', sans-serif" }}
                >
                  @purenesteggs ↗
                </a>
              </motion.div>
              <motion.div whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
                <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer"
                  className="inline-block font-black px-10 py-4 rounded-full"
                  style={{ background:'#FBBF24', color:'#1E3A8A', fontFamily:"'Unbounded', sans-serif" }}
                >
                  Order Now 🥚
                </a>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}