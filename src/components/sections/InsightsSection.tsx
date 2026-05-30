import { ArrowLeft, ArrowRight } from 'lucide-react'
import { insights } from '../../data/content'
import Button from '../common/Button'
import LinkArrow from '../common/LinkArrow'
import Pattern from '../common/Pattern'
import SectionShell from '../common/SectionShell'

function InsightsSection() {
  return (
    <>
      <SectionShell className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28">
        <div className="flex flex-col items-start gap-12">
          <h2 className="max-w-md text-[clamp(22px,4vw,34px)] font-light leading-[1.18]">Get yourself up-to-speed on all the things happening in fintech</h2>
          <Button variant="outline">Insights</Button>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {insights.map((insight, index) => (
            <article className={`grid items-center gap-8 rounded-[14px] bg-[#01141b]/85 p-7 transition-transform duration-300 hover:-translate-y-1 ${index === 0 ? 'md:col-span-2 md:grid-cols-[0.95fr_1fr]' : ''}`} key={`${insight.title}-${index}`}>
              {index === 0 && <Pattern />}
              <div className="flex flex-col gap-10">
                <div className="flex flex-col gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#00b4fd]">Getting Started</span>
                  <h3 className="text-[clamp(12px,2vw,32px)] font-normal leading-[1.18]">{insight.title}</h3>
                  <small className="block text-[#00b4fd]">
                    {insight.author}&nbsp;&nbsp;&nbsp;{insight.date}
                  </small>
                </div>
                <Button className="w-full" variant="outline">Read More</Button>
              </div>
            </article>
          ))}
          <LinkArrow className="justify-self-end md:col-span-2">Read All Insights</LinkArrow>
        </div>
      </SectionShell>

      <CaseStudies />
    </>
  )
}

function CaseStudies() {
  return (
    <SectionShell className="relative my-28 grid gap-12">
      <h2 className="text-center text-[clamp(34px,4vw,48px)] font-normal">Our Case Studies</h2>
      <div className="relative perspective-distant">
        {[0, 1, 2].map((cardIndex) => (
          <CaseStudyCard index={cardIndex} key={cardIndex} />
        ))}
      </div>

      <SectionShell className="relative flex items-center justify-center gap-6">
        <div className="flex items-center gap-6">
          <button className="grid size-9 place-items-center rounded-full border border-[#00b4fd] text-[#00b4fd] transition-colors hover:bg-[#00b4fd] hover:text-white" type="button" aria-label="Previous case study">
            <ArrowLeft className="size-4" />
          </button>
          <div className="flex gap-2">
            <span className="h-2 w-2 rounded-full border border-[#00b4fd]" />
            <span className="h-2 w-10 rounded-full bg-[#00b4fd]" />
            <span className="h-2 w-2 rounded-full border border-[#00b4fd]" />
            <span className="h-2 w-2 rounded-full border border-[#00b4fd]" />
          </div>
          <button className="grid size-9 place-items-center rounded-full border border-[#00b4fd] text-[#00b4fd] transition-colors hover:bg-[#00b4fd] hover:text-white" type="button" aria-label="Next case study">
            <ArrowRight className="size-4" />
          </button>
        </div>
        <div className='absolute right-0'>
          <LinkArrow>View All</LinkArrow>
        </div>
      </SectionShell>
    </SectionShell>
  )
}

function CaseStudyCard({ index }: { index: number }) {
  const stackClasses = [
    'relative z-20 bg-[#05262d]',
    'absolute left-1/2 top-0 -z-10 translate-x-[-57%] scale-95 bg-[#05262d]/55 pointer-events-none',
    'absolute left-1/2 top-0 -z-10 translate-x-[-43%] scale-95 bg-[#05262d]/55 pointer-events-none',
  ]

  return (
    <article className={`mx-auto flex w-[min(980px,100%)] flex-col gap-8 rounded-[14px] p-7 transition-transform duration-300 lg:flex-row md:grid-cols-2 ${stackClasses[index]}`}>
      <Pattern className="min-h-70 flex-1/2" />
      <div className="flex-1/2 flex-col items-stretch">
        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#00b4fd]">Getting Started</span>
        <h3 className="mt-5 max-w-100 text-[clamp(28px,3vw,42px)] font-normal leading-[1.18]">How we help brand reach out to more people</h3>
        <strong className="my-8 block text-2xl text-[#e9f4f9]/45">
          <img src="/images/logos/zoomerr.svg" alt="Zoomerr" width={100} />
        </strong>
        <Button className={`w-full ${index === 2 ? 'opacity-12' : ''}`} variant="outline">Read More</Button>
      </div>
    </article>
  )
}

export default InsightsSection
