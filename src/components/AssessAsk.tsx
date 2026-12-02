import { WhatsappLogo } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { useAnalyticsPage, whatsappClick } from '@/lib/goatcounter'
import { whatsappUrl } from '@/lib/whatsapp'

export type AssessLevel = 'igcse' | 'alevel' | 'ib'

const levelName: Record<AssessLevel, string> = {
  igcse: 'IGCSE',
  alevel: 'International A Level',
  ib: 'IB',
}

// One WhatsApp ask at the end of a level's "How ... is assessed" section (proposal 45).
export function AssessAsk({ level, subject }: { level: AssessLevel; subject: string }) {
  const page = useAnalyticsPage()
  const course = `${levelName[level]} ${subject}`
  return (
    <div className="max-w-full space-y-3 pt-2">
      <p>
        Questions about your child's {course} papers? Send us their year group and exam board on WhatsApp. We reply within the hour.
      </p>
      <Button
        asChild
        variant="outline"
        className="h-auto min-h-12 w-full scroll-mb-24 whitespace-normal px-4 py-3 text-center text-base font-semibold text-foreground sm:w-auto"
      >
        <a
          href={whatsappUrl(`Hi Gerard, I'd like to ask about ${course} tuition for my child.`)}
          {...whatsappClick(page, 'assess', level)}
          className="flex items-center justify-center gap-2"
        >
          <WhatsappLogo size={22} weight="fill" aria-hidden="true" className="shrink-0" />
          <span className="min-w-0">Ask about {course} on WhatsApp</span>
        </a>
      </Button>
    </div>
  )
}
