import { profile } from '../data'
import { Reveal, SectionHeading, Tape, Sparkle } from '../components/ui'

const notes = [
  { t: 'Curious', d: 'I like asking what the numbers are really saying.', c: 'bg-[#F7EAB0]', r: '-rotate-2' },
  { t: 'Clean', d: 'Careful data cleaning and preprocessing before any chart.', c: 'bg-[#F9D3E4]', r: 'rotate-1' },
  { t: 'Visual', d: 'Dashboards that make patterns easy to see and act on.', c: 'bg-[#E3DDF5]', r: '-rotate-1' },
  { t: 'Business-minded', d: 'Analysis connected to real business questions.', c: 'bg-[#F7EAB0]', r: 'rotate-2' },
]

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="about me" title={<>Why work with <span className="italic text-pink">Vasudha?</span></>} />
      <div className="grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-serif text-2xl leading-snug sm:text-3xl">{profile.intro}</p>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{profile.summary}</p>
          <p className="mt-6 flex items-center gap-2 font-script text-2xl text-plum">
            Computer Engineering student · Class of 2027 <Sparkle className="h-4 w-4" />
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-5">
          {notes.map((n, i) => (
            <Reveal key={n.t} delay={i * 0.08}>
              <div className={`relative ${n.c} ${n.r} h-full p-5 pt-8 shadow-note`}>
                <Tape className="-top-3 left-1/2 -translate-x-1/2" />
                <h3 className="font-script text-2xl font-bold text-plum">{n.t}</h3>
                <p className="mt-1 text-sm leading-relaxed">{n.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
