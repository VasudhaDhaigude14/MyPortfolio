import { useEffect, useState } from 'react'
import { Menu, X, Download } from 'lucide-react'
import { profile } from '../data'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Education', '#education'],
  ['Certifications', '#certifications'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all ${scrolled || open ? 'bg-cream/90 shadow-sm backdrop-blur' : ''}`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4" aria-label="Main">
        <a href="#top" className="font-script text-3xl font-bold leading-none text-ink">
          Vasudha<span className="text-pink">.</span>
        </a>
        <ul className="hidden items-center gap-7 text-sm font-medium lg:flex">
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="relative py-1 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-pink after:transition-transform hover:after:scale-x-100">
                {label}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resume} download className="btn hidden bg-ink text-cream lg:inline-flex">
          <Download size={16} /> Resume
        </a>
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-ink/10 px-5 pb-6 lg:hidden">
          <ul className="flex flex-col gap-1 py-3">
            {links.map(([label, href]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-2 font-serif text-2xl font-semibold">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <a href={profile.resume} download className="btn bg-ink text-cream">
            <Download size={16} /> Download Resume
          </a>
        </div>
      )}
    </header>
  )
}
