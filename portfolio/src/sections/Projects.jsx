import { Github, ArrowRight } from 'lucide-react'
import { projects } from '../data'
import { Reveal, SectionHeading, ChartArt } from '../components/ui'

function GithubButton({ url }) {
  const common = 'btn border-2 border-ink text-ink'
  if (url) {
    return (
      <a href={url} target="_blank" rel="noopener noreferrer" className={`${common} hover:bg-ink hover:text-cream`}>
        <Github size={16} /> GitHub
      </a>
    )
  }
  return (
    <span aria-disabled="true" title="Repository link coming soon" className={`${common} cursor-not-allowed opacity-45`}>
      <Github size={16} /> GitHub · soon
    </span>
  )
}

function Tech({ list }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {list.map((t) => (
        <li key={t} className="rounded-full bg-ink px-3 py-1 text-xs font-bold tracking-wide text-cream">{t}</li>
      ))}
    </ul>
  )
}

function Card({ p, i }) {
  const dark = i % 2 === 0
  return (
    <Reveal>
      <article className={`overflow-hidden rounded-3xl border-2 border-ink shadow-note ${dark ? 'bg-ink text-paper' : 'bg-paper'}`}>
        <div className="grid md:grid-cols-[.8fr_1.2fr]">
          <div className={`relative flex min-h-[180px] flex-col justify-between p-7 ${dark ? 'bg-plum' : 'bg-sun'}`}>
            <span className={`font-serif text-7xl font-extrabold leading-none ${dark ? 'text-sun' : 'text-ink'}`}>{p.no}</span>
            <ChartArt variant={i} className="mt-6 w-full max-w-[220px]" />
          </div>
          <div className="p-7 md:p-9">
            <h3 className="font-serif text-3xl font-extrabold leading-tight">{p.title}</h3>
            <p className={`mt-3 leading-relaxed ${dark ? 'text-paper/80' : 'text-ink/75'}`}>{p.blurb}</p>

            {p.cases ? (
              <ol className="mt-6 grid gap-3 sm:grid-cols-3">
                {p.cases.map((c, k) => (
                  <li key={c.title} className="relative rounded-xl bg-paper/10 p-4">
                    <span className="font-script text-xl text-sun">case {k + 1}</span>
                    <h4 className="font-serif text-base font-semibold leading-snug">{c.title}</h4>
                    <p className="mt-1 text-xs leading-relaxed text-paper/75">{c.text}</p>
                    {k < p.cases.length - 1 && (
                      <ArrowRight aria-hidden="true" size={18} className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-sun sm:block" />
                    )}
                  </li>
                ))}
              </ol>
            ) : (
              <ul className="mt-6 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                {p.points.map((x) => (
                  <li key={x} className="flex gap-2"><span className="text-pink">✦</span>{x}</li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <Tech list={p.tech} />
              <div className={dark ? '[&_.btn]:border-paper [&_.btn]:text-paper [&_a.btn:hover]:bg-paper [&_a.btn:hover]:text-ink' : ''}>
                <GithubButton url={p.github} />
              </div>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-24">
      <SectionHeading eyebrow="featured work" title="Featured Projects" />
      <div className="grid gap-10">
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>
    </section>
  )
}
