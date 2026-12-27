import { motion } from 'framer-motion'
import { Download, ArrowDownRight, MapPin } from 'lucide-react'
import { profile } from '../data'
import { Sparkle } from '../components/ui'

export default function Hero() {
  return (
    <section id="top" className="grid-paper relative overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="eyebrow flex items-center gap-2">
            Hey, I'm Vasudha <Sparkle className="h-5 w-5" />
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-2 font-serif text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Turning <span className="italic text-pink">Raw Data</span> Into Meaningful Insights.
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 font-script text-3xl text-plum">
            {profile.tagline}
          </motion.p>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="mt-5 max-w-xl text-lg leading-relaxed text-ink/80">
            {profile.intro}
          </motion.p>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn bg-pink text-white shadow-note">
              View Projects <ArrowDownRight size={18} />
            </a>
            <a href={profile.resume} download className="btn border-2 border-ink text-ink hover:bg-ink hover:text-cream">
              <Download size={16} /> Download Resume
            </a>
          </motion.div>
        </div>

        {/* ID-badge card, inspired by the lanyard-style reference */}
        <motion.div
          initial={{ opacity: 0, rotate: 6, y: 30 }}
          animate={{ opacity: 1, rotate: -2.5, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div aria-hidden="true" className="absolute -top-5 left-1/2 z-10 h-10 w-7 -translate-x-1/2 rounded-md border-2 border-ink/70 bg-gradient-to-b from-zinc-200 to-zinc-400" />
          <div className="rounded-2xl border-2 border-ink bg-sage p-4 shadow-note">
            <div className="overflow-hidden rounded-xl border-2 border-ink">
              <img src="/vasudha.jpg" alt="Illustrated portrait of Vasudha Dhaigude" width="600" height="600" fetchpriority="high" className="aspect-square w-full object-cover" />
            </div>
            <div className="mt-4 flex items-end justify-between gap-3">
              <div>
                <p className="font-script text-2xl leading-none text-pink">data analyst</p>
                <p className="font-serif text-2xl font-extrabold leading-tight">{profile.name}</p>
                <p className="mt-1 flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-ink/60">
                  <MapPin size={12} /> Pune, India
                </p>
              </div>
              <div aria-hidden="true" className="barcode h-12 w-24 shrink-0" />
            </div>
          </div>
          <Sparkle className="absolute -right-4 -top-3 h-9 w-9" />
          <Sparkle color="#F0489E" className="absolute -bottom-4 -left-3 h-6 w-6" />
        </motion.div>
      </div>
    </section>
  )
}
