import { motion } from 'framer-motion'

export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}

export function Sparkle({ className = '', color = '#FFD84A' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path d="M12 0c.6 6.6 4.8 10.8 12 12-7.2 1.2-11.4 5.4-12 12-.6-6.6-4.8-10.8-12-12C7.2 10.8 11.4 6.6 12 0z" fill={color} />
    </svg>
  )
}

export function Tape({ className = '' }) {
  return <span aria-hidden="true" className={`tape absolute block h-6 w-20 ${className}`} />
}

export function SectionHeading({ eyebrow, title, light = false }) {
  return (
    <div className="mb-12">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`font-serif text-4xl font-extrabold leading-[1.05] sm:text-5xl md:text-6xl ${light ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
    </div>
  )
}

// Decorative, number-free mini chart (illustration only, not data).
export function ChartArt({ variant = 0, className = '' }) {
  const sets = [
    [40, 70, 50, 90, 60, 80],
    [30, 55, 80, 45, 95, 65],
    [60, 40, 75, 55, 85, 50],
  ]
  const bars = sets[variant % 3]
  return (
    <svg aria-hidden="true" viewBox="0 0 120 60" className={className}>
      {bars.map((h, i) => (
        <rect key={i} x={8 + i * 18} y={56 - h * 0.5} width="11" height={h * 0.5} rx="2" fill={i % 2 ? '#F0489E' : '#FFD84A'} />
      ))}
      <path d="M8 40 L26 28 L44 34 L62 14 L80 22 L98 8" fill="none" stroke="#FBF4E4" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
