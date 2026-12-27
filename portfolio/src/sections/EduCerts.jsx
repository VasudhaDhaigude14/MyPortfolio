import { GraduationCap, Award } from 'lucide-react'
import { education, certifications } from '../data'
import { Reveal, SectionHeading, Tape } from '../components/ui'

export function Education() {
  return (
    <section id="education" className="grid-paper bg-sage/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading eyebrow="where I learn" title="Education" />
        <ol className="relative grid gap-6 border-l-2 border-dashed border-ink/40 pl-8 md:max-w-3xl">
          {education.map((e, i) => (
            <Reveal key={e.degree} delay={i * 0.08}>
              <li className="relative">
                <span aria-hidden="true" className={`absolute -left-[2.65rem] top-2 grid h-8 w-8 place-items-center rounded-full border-2 border-ink ${e.current ? 'bg-pink text-white' : 'bg-sun'}`}>
                  <GraduationCap size={16} />
                </span>
                <div className={`rounded-2xl border-2 border-ink bg-paper p-5 ${e.current ? 'shadow-note' : ''}`}>
                  <h3 className="font-serif text-xl font-extrabold">{e.degree}</h3>
                  <p className="mt-1 text-ink/75">{e.school}</p>
                  {e.years && <p className="mt-2 font-script text-xl text-pink">{e.years}</p>}
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="proof of practice" title="Certifications & Achievements" />
      <div className="grid gap-8 md:grid-cols-3">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.08}>
            <div className={`relative h-full bg-paper p-6 pt-9 shadow-note ${i % 2 ? 'rotate-1' : '-rotate-1'}`}>
              <Tape className="-top-3 left-6" />
              <Award className="text-pink" />
              <h3 className="mt-3 font-serif text-xl font-extrabold leading-snug">{c.title}</h3>
              <p className="mt-2 text-sm text-ink/75">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
