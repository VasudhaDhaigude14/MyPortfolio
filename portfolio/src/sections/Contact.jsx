import { Mail, Phone, MapPin, Linkedin, Github, Download } from 'lucide-react'
import { profile } from '../data'
import { Reveal, SectionHeading } from '../components/ui'

function Row({ icon: Icon, label, value, href }) {
  const body = (
    <>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-sun text-ink"><Icon size={18} /></span>
      <span>
        <span className="block text-xs font-bold uppercase tracking-widest text-paper/60">{label}</span>
        <span className="block break-all font-medium">{value}</span>
      </span>
    </>
  )
  const cls = 'flex items-center gap-4 rounded-2xl border border-paper/20 p-4'
  return href ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`${cls} transition-colors hover:bg-paper/10`}>{body}</a>
  ) : (
    <div className={cls}>{body}</div>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="grid-paper-dark bg-ink py-24 text-paper">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-2">
        <Reveal>
          <SectionHeading light eyebrow="let's talk" title="Let's turn data into decisions." />
          <p className="max-w-md text-lg text-paper/80">
            Open to entry-level Data Analyst opportunities. Send me a message and I'll get back to you.
          </p>
          <a href={profile.resume} download className="btn mt-8 bg-sun text-ink">
            <Download size={16} /> Download Resume
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="grid gap-3">
            <Row icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} />
            <Row icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone.replace(/\s/g, '')}`} />
            <Row icon={MapPin} label="Location" value={profile.location} />
            {profile.linkedin && <Row icon={Linkedin} label="LinkedIn" value={profile.linkedin.replace('https://', '')} href={profile.linkedin} />}
            {profile.github && <Row icon={Github} label="GitHub" value={profile.github.replace('https://', '')} href={profile.github} />}
          </div>
        </Reveal>
      </div>
      <p className="mt-16 text-center text-sm text-paper/50">© {new Date().getFullYear()} Vasudha Dhaigude · Built with React, Tailwind & Framer Motion</p>
    </section>
  )
}
