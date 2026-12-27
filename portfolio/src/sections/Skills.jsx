import { skillGroups, competencies } from '../data'
import { Reveal, SectionHeading } from '../components/ui'

export default function Skills() {
  return (
    <section id="skills" className="grid-paper-dark bg-ink py-24 text-paper">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading light eyebrow="toolkit" title="Technical Skills" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-paper/20 bg-paper/5 p-6">
                <h3 className="font-serif text-xl font-semibold text-sun">{g.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li key={s} className="rounded-full bg-sun px-3.5 py-1.5 text-sm font-bold text-ink">{s}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.3}>
            <div className="h-full rounded-2xl border border-pink/60 bg-pink/15 p-6">
              <h3 className="font-serif text-xl font-semibold text-pink">Core Competencies</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {competencies.map((s) => (
                  <li key={s} className="rounded-full border border-paper/50 px-3.5 py-1.5 text-sm font-medium">{s}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
