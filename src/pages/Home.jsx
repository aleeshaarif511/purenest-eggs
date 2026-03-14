import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'

function Counter({ target, suffix = '' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        let start = 0
        const step = Math.ceil(target / 80)
        const timer = setInterval(() => {
          start += step
          if (start >= target) { setCount(target); clearInterval(timer) }
          else setCount(start)
        }, 20)
      }
    }, { threshold: 0.5 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>
}



function FloatingEggs() {
  const items = [
    { emoji: '🥚', top: '8%',  left: '3%',  size: '2.5rem', duration: 4,   delay: 0 },
    { emoji: '🍳', top: '12%', right: '4%', size: '3.5rem', duration: 5,   delay: 0.5 },
    { emoji: '🥚', top: '22%', left: '8%',  size: '2rem',   duration: 3.5, delay: 1 },
    { emoji: '🍳', top: '30%', right: '9%', size: '2.8rem', duration: 6,   delay: 0.2 },
    { emoji: '🥚', top: '40%', left: '2%',  size: '3rem',   duration: 4.5, delay: 1.5 },
    { emoji: '🍽️', top: '48%', right: '3%', size: '2.2rem', duration: 3.8, delay: 0.8 },
    { emoji: '🥚', top: '55%', left: '6%',  size: '3.5rem', duration: 5.2, delay: 0.3 },
    { emoji: '🍳', top: '62%', right: '7%', size: '2rem',   duration: 4.2, delay: 1.2 },
    { emoji: '🥚', top: '70%', left: '4%',  size: '2.6rem', duration: 3.6, delay: 0.6 },
    { emoji: '🍳', top: '78%', right: '5%', size: '3rem',   duration: 5.5, delay: 1.8 },
    { emoji: '🥚', top: '85%', left: '9%',  size: '2.2rem', duration: 4.8, delay: 0.4 },
    { emoji: '🍳', top: '90%', right: '2%', size: '3.2rem', duration: 4,   delay: 1.1 },
    { emoji: '🥚', top: '15%', left: '45%', size: '1.8rem', duration: 6,   delay: 2 },
    { emoji: '🍽️', top: '60%', left: '48%', size: '2rem',   duration: 5,   delay: 0.9 },
    { emoji: '🥚', top: '35%', left: '92%', size: '2.4rem', duration: 4.3, delay: 1.4 },
    { emoji: '🍳', top: '75%', left: '91%', size: '1.9rem', duration: 3.9, delay: 0.7 },
    { emoji: '🥚', top: '5%',  left: '55%', size: '2.2rem', duration: 4.1, delay: 1.6 },
    { emoji: '🍳', top: '50%', left: '20%', size: '2.8rem', duration: 5.8, delay: 0.1 },
    { emoji: '🥚', top: '95%', left: '30%', size: '2rem',   duration: 3.7, delay: 1.3 },
    { emoji: '🍽️', top: '25%', left: '75%', size: '3rem',   duration: 6.2, delay: 0.6 },
  ]

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {items.map((item, i) => (
        <motion.span key={i} className="absolute select-none"
          style={{ 
            top: item.top, 
            left: item.left, 
            right: item.right, 
            fontSize: item.size, 
            opacity: 0.13,
            filter: 'sepia(0.8) saturate(2.5) hue-rotate(-10deg) brightness(1.1)',
            textShadow: '0 0 20px rgba(251, 191, 36, 0.4), 0 0 40px rgba(217, 119, 6, 0.3)'
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, i % 2 === 0 ? 15 : -15, 0],
            opacity: [0.10, 0.20, 0.10],
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: item.duration, repeat: Infinity, ease: 'easeInOut', delay: item.delay }}
        >
          {item.emoji}
        </motion.span>
      ))}
    </div>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])

  return (
    <div style={{ background: '#F5E6D3', color: '#2C1810', fontFamily: "'Space Grotesk', sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Unbounded:wght@400;700;900&display=swap');
        * { box-sizing: border-box; }
        ::selection { background: #FBBF24; color: #1E3A8A; }
        .bento-card { background: rgba(30, 58, 138, 0.12); border: 2px solid rgba(30, 58, 138, 0.3); border-radius: 20px; }
        .bento-card:hover { border-color: rgba(251, 191, 36, 0.7); background: rgba(251, 191, 36, 0.18); }
        .glow-lime { box-shadow: 0 0 40px rgba(251, 191, 36, 0.4); }
        .text-stroke { -webkit-text-stroke: 3px #1E40AF; color: transparent; }
      `}</style>

      <FloatingEggs />

      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden pt-10 z-10">

        <motion.div animate={{ scale:[1,1.3,1], opacity:[0.3,0.6,0.3] }} transition={{ duration:7, repeat:Infinity }}
          className="absolute top-[-200px] right-[-100px] w-[600px] h-[600px] rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle, rgba(30, 64, 175, 0.15) 0%, transparent 70%)' }} />
        <motion.div animate={{ scale:[1,1.2,1], opacity:[0.2,0.5,0.2] }} transition={{ duration:9, repeat:Infinity, delay:2 }}
          className="absolute bottom-[-100px] left-[-200px] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{ background:'radial-gradient(circle, rgba(251, 191, 36, 0.15) 0%, transparent 70%)' }} />

        <motion.div style={{ y }} className="relative z-10 max-w-7xl mx-auto w-full">

          {/* LOUD Brand Name */}
          <div className="mb-4 leading-none">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}
              className="font-black leading-[0.85]"
              style={{ fontSize:'clamp(5rem, 16vw, 13rem)', fontFamily:"'Unbounded', sans-serif", color:'#1E3A8A' }}
            >
              PURE
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={1}
              className="font-black leading-[0.85] text-stroke"
              style={{ fontSize:'clamp(5rem, 16vw, 13rem)', fontFamily:"'Unbounded', sans-serif" }}
            >
              NEST
            </motion.div>
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={2}
              className="font-black leading-[0.85]"
              style={{ fontSize:'clamp(5rem, 16vw, 13rem)', fontFamily:"'Unbounded', sans-serif", color:'#F59E0B' }}
            >
              EGGS.
            </motion.div>
          </div>

          {/* Bottom row */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}
            className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mt-12"
          >
            <p className="max-w-sm text-base leading-relaxed" style={{ color:'#6B5744' }}>
              Supplying <span style={{ color:'#1E40AF', fontWeight:700 }}>fresh graded eggs</span> in bulk to bakeries, food chains & vendors across Pakistan. 🇵🇰
            </p>
            <div className="flex gap-4 flex-wrap">
              <motion.div whileHover={{ scale:1.06 }} whileTap={{ scale:0.95 }}>
                <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer"
                  className="inline-block font-bold px-8 py-4 rounded-full text-base glow-lime"
                  style={{ background:'#FBBF24', color:'#1E3A8A' }}
                >
                  Order Now 🥚
                </a>
              </motion.div>
              <motion.div whileHover={{ scale:1.06 }} whileTap={{ scale:0.95 }}>
                <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer"
                  className="inline-block font-bold px-8 py-4 rounded-full text-base"
                  style={{ border:'2px solid rgba(30, 58, 138, 0.3)', color:'#1E3A8A', background:'rgba(30, 58, 138, 0.08)', backdropFilter:'blur(10px)' }}
                >
                  WhatsApp 🥚
                </a>
              </motion.div>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}
            className="mt-20 grid grid-cols-3 gap-6 max-w-lg"
          >
            {[
              { target:500,   suffix:'+', label:'Vendors' },
              { target:10000, suffix:'+', label:'Eggs / Day' },
             
            ].map((s) => (
              <div key={s.label}>
                <div className="font-black text-3xl" style={{ color:'#1E40AF', fontFamily:"'Unbounded', sans-serif" }}>
                  <Counter target={s.target} suffix={s.suffix} />
                </div>
                <div className="text-xs mt-1" style={{ color:'#8B7355' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div animate={{ y:[0,8,0] }} transition={{ duration:2, repeat:Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10"
          style={{ color:'rgba(44, 24, 16, 0.3)' }}
        >
          <span className="text-xs tracking-widest uppercase font-medium">scroll</span>
          <div className="w-px h-10" style={{ background:'linear-gradient(to bottom, rgba(44, 24, 16, 0.3), transparent)' }} />
        </motion.div>
      </section>

      

      {/* ── BENTO GRID ── */}
      <section className="py-24 px-6 md:px-16 max-w-7xl mx-auto relative z-10">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} className="mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color:'#1E40AF' }}>Why PureNest</span>
          <h2 className="font-black mt-2 leading-none" style={{ fontSize:'clamp(2.5rem,6vw,5rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
            BUILT FOR<br /><span className="text-stroke">BUSINESS.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[180px]">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={0}
            whileHover={{ scale:1.02 }}
            className="bento-card col-span-2 row-span-2 p-8 flex flex-col justify-between transition-all duration-300"
          >
            <span className="text-6xl">🚚</span>
            <div>
              <h3 className="font-black text-2xl mb-2" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E3A8A' }}>Reliable<br />Delivery</h3>
              <p className="text-sm" style={{ color:'#6B5744' }}>On-time every single time. Your supply chain stays unbroken.</p>
            </div>
            <div className="h-1 w-16 rounded-full" style={{ background:'#1E40AF' }} />
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={1}
            className="bento-card p-6 flex flex-col justify-between transition-all duration-300"
            style={{ background:'rgba(30, 64, 175, 0.2)', borderColor:'rgba(30, 64, 175, 0.5)' }}
          >
            <span className="text-3xl">✅</span>
            <div>
              <div className="font-black text-3xl" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E40AF' }}>
                <Counter target={500} suffix="+" />
              </div>
              <p className="text-xs mt-1" style={{ color:'#6B5744' }}>Happy Vendors</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={2}
            className="bento-card p-6 flex flex-col justify-between transition-all duration-300"
            style={{ background:'rgba(251, 191, 36, 0.25)', borderColor:'rgba(251, 191, 36, 0.6)' }}
          >
            <span className="text-3xl">🌿</span>
            <div>
              <div className="font-black text-xl mb-1" style={{ fontFamily:"'Unbounded', sans-serif", color:'#F59E0B' }}>Farm<br />Fresh</div>
              <p className="text-xs" style={{ color:'#6B5744' }}>Direct from trusted farms</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={3}
            className="bento-card col-span-2 p-6 flex items-center justify-between transition-all duration-300"
          >
            <div>
              <div className="font-black text-4xl" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E40AF' }}>
                <Counter target={10000} suffix="+" />
              </div>
              <p className="text-sm mt-1" style={{ color:'#6B5744' }}>Eggs supplied daily</p>
            </div>
            <motion.span animate={{ rotate:[0,15,-15,0], scale:[1,1.2,1] }} transition={{ duration:3, repeat:Infinity }}
              className="text-6xl">🥚</motion.span>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={4}
            className="bento-card p-6 flex flex-col justify-between transition-all duration-300"
          >
            <span className="text-3xl">📦</span>
            <div>
              <div className="font-black text-lg" style={{ fontFamily:"'Unbounded', sans-serif", color:'#1E3A8A' }}>Bulk<br />Friendly</div>
              <p className="text-xs mt-1" style={{ color:'#6B5744' }}>Any quantity</p>
            </div>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={5}
            className="bento-card p-6 flex flex-col justify-between transition-all duration-300"
            style={{ background:'rgba(245, 158, 11, 0.22)', borderColor:'rgba(245, 158, 11, 0.6)' }}
          >
            <span className="text-3xl">💰</span>
            <div>
              <div className="font-black text-lg" style={{ fontFamily:"'Unbounded', sans-serif", color:'#D97706' }}>Best<br />Rates</div>
              <p className="text-xs mt-1" style={{ color:'#6B5744' }}>Competitive pricing</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── HOW TO ORDER ── */}
      <section className="py-24 px-6 md:px-16 relative overflow-hidden z-10">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background:'linear-gradient(135deg, rgba(30, 64, 175, 0.12) 0%, rgba(251, 191, 36, 0.12) 100%)' }} />

        <div className="max-w-7xl mx-auto relative">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} className="mb-16 text-center">
            <span className="text-xs font-bold uppercase tracking-[0.3em]" style={{ color:'#F59E0B' }}>Simple Process</span>
            <h2 className="font-black mt-2" style={{ fontSize:'clamp(2.5rem,6vw,5rem)', fontFamily:"'Unbounded', sans-serif", color:'#2C1810' }}>
              ORDER IN<br /><span style={{ color:'#F59E0B' }}>3 STEPS.</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step:'01', icon:'🥚', title:'Decide',     desc:'Figure out how many dozens your business needs. Small batch or bulk — we handle it all.', color:'#1E40AF' },
              { step:'02', icon:'📱', title:'Contact Us', desc:'Call or WhatsApp us directly to place your order. Quick and easy.', color:'#F59E0B' },
              { step:'03', icon:'🚚', title:'Delivered',  desc:'Fresh eggs delivered straight to your doorstep, right on schedule.', color:'#2563EB' },
            ].map((item, i) => (
              <motion.div key={item.step}
                variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} custom={i*0.2}
                whileHover={{ y:-8, scale:1.02 }}
                className="bento-card p-8 transition-all duration-300 relative overflow-hidden"
              >
                <div className="absolute top-4 right-4 font-black text-7xl leading-none pointer-events-none"
                  style={{ color:'rgba(30, 58, 138, 0.06)', fontFamily:"'Unbounded', sans-serif" }}
                >{item.step}</div>
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-6"
                  style={{ background:`${item.color}20`, border:`1px solid ${item.color}40` }}
                >{item.icon}</div>
                <h3 className="font-black text-2xl mb-3" style={{ fontFamily:"'Unbounded', sans-serif", color:item.color }}>{item.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color:'#6B5744' }}>{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once:true }} className="text-center mt-14">
            <motion.div whileHover={{ scale:1.05 }} whileTap={{ scale:0.95 }}>
              <a href="https://wa.me/923090786132" target="_blank" rel="noopener noreferrer"
                className="inline-block font-black px-12 py-5 rounded-full text-xl glow-lime"
                style={{ background:'#FBBF24', color:'#1E3A8A', fontFamily:"'Unbounded', sans-serif" }}
              >
                PLACE YOUR ORDER 🥚
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </div>
  )
}