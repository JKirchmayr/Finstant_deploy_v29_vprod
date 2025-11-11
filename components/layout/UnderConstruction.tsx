import Link from 'next/link'
import { Construction, Mail, Radar, Sparkles } from 'lucide-react'
import Image from 'next/image'

export const UnderConstruction = () => {
  return (
    <div className="flex h-dvh flex-col items-center justify-center gap-10 px-6 py-16">
      <div className="flex flex-col items-center gap-6 text-center">
        <Image
          width={100}
          height={100}
          src="/images/logo_small.jpg"
          alt="Under Construction"
          className="rounded-lg"
        />
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold flex">Finstant is under construction </h1>
        </div>
      </div>

      <div className="flex flex-col items-center gap-4 rounded-2xl px-8 py-6 text-left  sm:flex-row sm:items-center sm:text-left">
        <div className="space-y-1 text-center sm:text-left">
          <p className="text-sm font-medium">
            For any inquiries, please contact{' '}
            <Link
              className="rounded-full px-1 text-muted-foreground"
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
