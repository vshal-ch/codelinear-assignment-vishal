import Button from './Button'
import SectionShell from './SectionShell'

interface DarkCtaProps {
  backTitle: string
  body: string
}

function DarkCta({ backTitle, body }: DarkCtaProps) {
  return (
    <SectionShell className="relative mt-32 overflow-hidden rounded-[18px] bg-[linear-gradient(90deg,#031b22,#000d12)] px-7 py-12 md:px-14 lg:px-16 lg:py-24">
      <div className="absolute bottom-0 left-0 z-2 hidden h-full w-full bg-[radial-gradient(circle_at_50%_100%,rgba(0,0,0,0.9),transparent_30rem)] lg:block" />
      <div className="absolute bottom-0 left-0 z-2 hidden h-full w-full bg-[linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,0.7))] lg:block" />
      <div className="absolute left-0 right-0 top-0 z-0 hidden w-full lg:block">
        <span className="inline-flex w-full translate-x-14 -translate-y-12 flex-col items-end justify-start text-[460px] font-bold leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_#0057DAEA]">
          {backTitle}
        </span>
      </div>

      <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
        <div>
          <h2 className="max-w-xl text-[clamp(34px,4vw,48px)] font-normal leading-[1.18] text-[#e9f4f9]">Take the full advantage of going paper-less now.</h2>
          <p className="mt-6 max-w-117.5 text-sm leading-relaxed text-[#e9f4f9]/70">{body}</p>
        </div>
        <div className="flex flex-wrap gap-5 text-[#e9f4f9]">
          <Button variant="outline">Contact Us</Button>
          <Button>Request Demo</Button>
        </div>
      </div>
    </SectionShell>
  )
}

export default DarkCta
