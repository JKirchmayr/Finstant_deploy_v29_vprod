import Link from 'next/link'
import { Construction, Mail, Radar, Sparkles } from 'lucide-react'

export const UnderConstruction = () => {

  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-10 px-6 py-16">
      <div className="flex flex-col items-center gap-6 text-center">
        
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold flex">
           Finstant is under construction <Construction className="size-8 shrink-0 ml-2 text-yellow-500" />
          </h1>
        </div>
        <p className="max-w-xl text-base leading-relaxed sm:text-lg">
          We&apos;re crafting the next evolution of Private Market Intelligence to
          help you move faster, see deeper, and make smarter decisions in a market
          that never sleeps.
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-2xl border px-8 py-6 text-left shadow-2xl backdrop-blur-lg sm:flex-row sm:items-center sm:text-left">
        <Mail className="h-6 w-6 flex-shrink-0" />
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-sm font-medium">
            For any inquiries, please contact{' '}
            <Link
              className="rounded-full border border-border px-3 py-1 font-semibold transition bg-accent hover:bg-accent-foreground hover:text-background"
              href="mailto:rcunego@finstant.ai"
            >
              rcunego@finstant.ai
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}


