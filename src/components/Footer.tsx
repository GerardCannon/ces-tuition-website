import { Envelope, MapPin, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { Separator } from '@/components/ui/separator'
import { Logo, logoLockupClass } from '@/components/Logo'
import { footerContactClick, useAnalyticsPage, whatsappClick } from '@/lib/goatcounter'
import { WHATSAPP_DISPLAY, useWhatsappLink } from '@/lib/whatsapp'

const quickLinks = [
  { label: 'Curricula', href: '#services' },
  { label: 'Why us', href: '#features' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Reviews', href: '#testimonials' },
  { label: 'Free trial', href: '#enquire' },
]

// Page links in Quick links; not section anchors, so no sectionBase.
const quickPageLinks = [{ label: 'Free resources', href: '/free-resources/' }]

const curriculaLinks = [
  { label: 'IGCSE', href: '/curricula/british/' },
  { label: 'A-level', href: '/a-level-tutor/' },
  { label: 'IB', href: '/curricula/ib/' },
  { label: 'American curriculum', href: '/curricula/american/' },
]

// Live subject pages only. Two columns of 44px tap targets on phones, a plain list from md up.
const subjectLinks = [
  { label: 'Maths', href: '/igcse-gcse-maths-tutor/' },
  { label: 'IB Maths', href: '/ib-maths-tutor/' },
  { label: 'English', href: '/english-tutor/' },
  { label: 'Chemistry', href: '/chemistry-tutor/' },
  { label: 'Physics', href: '/physics-tutor/' },
  { label: 'Biology', href: '/biology-tutor/' },
  { label: 'Economics', href: '/economics-tutor/' },
]

export function Footer({ sectionBase = '' }: { sectionBase?: string }) {
  const whatsappHref = useWhatsappLink()
  const page = useAnalyticsPage()
  return (
    <footer className="bg-primary text-primary-foreground pb-24 md:pb-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[20rem_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-12 mb-12">
          <div>
            <Logo variant="footer" className={`mb-4 block h-auto ${logoLockupClass}`} />
            <p className="text-primary-foreground leading-relaxed">
              CES Tuition is online tuition for families across the UAE, taught by UK‑trained subject specialists.
            </p>
          </div>

          <div>
            <p className="font-bold text-lg mb-4">Quick links</p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={`${sectionBase}${link.href}`} className="text-primary-foreground hover:underline underline-offset-4">
                    {link.label}
                  </a>
                </li>
              ))}
              {quickPageLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-primary-foreground hover:underline underline-offset-4">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-bold text-lg mb-4">Curricula</p>
            <ul className="space-y-3 text-primary-foreground">
              {curriculaLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-primary-foreground hover:underline underline-offset-4">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <p className="font-bold text-lg mt-8 mb-2 md:mb-4">Subjects</p>
            <ul className="grid grid-cols-2 gap-x-6 md:grid-cols-1 md:gap-y-3 text-primary-foreground">
              {subjectLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="flex min-h-11 items-center text-primary-foreground hover:underline underline-offset-4 md:inline md:min-h-0">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-bold text-lg mb-4">Contact</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Envelope size={20} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <a href="mailto:Gerard@CannonEducationSolutions.com" {...footerContactClick('email')} className="text-primary-foreground hover:underline underline-offset-4 break-all">
                  Gerard@CannonEducationSolutions.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={20} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <a href="tel:+971585041916" {...footerContactClick('phone')} className="text-primary-foreground hover:underline underline-offset-4">
                  {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <WhatsappLogo size={20} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <a href={whatsappHref()} {...whatsappClick(page, 'footer')} className="text-primary-foreground hover:underline underline-offset-4">
                  WhatsApp {WHATSAPP_DISPLAY}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-1" aria-hidden="true" />
                <span className="text-primary-foreground">
                  Registered office: Al Mtsannid Suburb - Sharjah - United Arab Emirates. Lessons are live online across all emirates.
                </span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-primary-foreground/30 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-primary-foreground text-sm">
          <div className="text-center md:text-left">
            <p>© {new Date().getFullYear()} CES Tuition. All rights reserved.</p>
            <p className="mt-1 text-xs">CES Tuition is a trading name of Cannon Education Solutions LLC.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href="https://app.cestuition.com/privacy-policy" className="hover:underline underline-offset-4">
              Privacy Policy
            </a>
            <a href="https://app.cestuition.com/eula" className="hover:underline underline-offset-4">
              Terms of Service
            </a>
            <a href="https://app.cestuition.com" className="hover:underline underline-offset-4 font-medium">
              Portal login
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
