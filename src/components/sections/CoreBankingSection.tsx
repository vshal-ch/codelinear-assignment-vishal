import { coreFeatures } from '../../data/content'
import Button from '../common/Button'
import CheckList from '../common/CheckList'
import DarkCta from '../common/DarkCta'
import LinkArrow from '../common/LinkArrow'
import SectionShell from '../common/SectionShell'

function CoreBankingSection() {
  return (
    <section className="relative bg-[#000d12] pb-28">
      <SectionShell className="mb-40 flex min-h-160 w-full items-center gap-14 sm:flex-col md:flex-row lg:mb-0 lg:flex-row lg:gap-24">
        <div className="absolute -left-36 top-37.5 z-0 hidden w-full lg:block">
          <span className="absolute text-[460px] font-bold leading-[0.8] text-transparent [-webkit-text-stroke:1.5px_rgba(0,180,253,0.22)] after:absolute after:inset-0 after:bg-linear-to-b after:from-transparent after:to-slate-950">CB7</span>
        </div>

        <SectionShell className="relative z-10">
          <h2 className="max-w-lg text-[clamp(30px,4vw,44px)] font-normal leading-[1.18]">A complete cloud-based core banking.</h2>
          <p className="mt-5 max-w-80 text-base leading-snug text-[#e9f4f9]/70">Faster time to market with our cloud-based core banking services</p>
          <div className="mt-8 flex flex-col items-start gap-4">
            <Button>Request Demo</Button>
            <LinkArrow className="ml-0 block w-max">Learn More</LinkArrow>
          </div>
        </SectionShell>

        <div className="absolute right-0 z-10 w-3/5 translate-y-70 rounded-tl-lg border-[1.5px] border-b-0 border-r-0 border-[#00b4fd] bg-transparent py-2 pl-2 md:max-w-120 lg:top-0 lg:w-fit lg:translate-y-30">
          <img src="/images/core-banking-1.png" alt="Core banking dashboard" />
          <div className="absolute bottom-0 right-0 h-4 lg:h-9 w-[calc(100%+80px)] translate-y-full rounded-bl-xl lg:rounded-bl-2xl rounded-tl-lg border-[1.5px] border-r-0 border-[#00b4fd]" />
        </div>
      </SectionShell>

      <SectionShell className="mb-110 flex flex-row items-center justify-end py-16 md:mb-110 lg:mb-0 lg:py-24">
        <div className="absolute left-0 z-10 w-3/5 translate-y-100 rounded-tr-lg border-[1.5px] border-b-0 border-l-0 border-[#00b4fd] bg-transparent py-2 pr-2 md:w-1/2 md:max-w-120 lg:w-fit lg:translate-y-0">
          <img src="/images/core-banking-2.png" alt="Core banking operations dashboard" />
          <div className="absolute bottom-0 left-0 h-4 lg:h-9 w-[calc(100%+80px)] translate-y-full rounded-br-xl lg:rounded-br-2xl rounded-tr-lg border-[1.5px] border-l-0 border-[#00b4fd]" />
        </div>

        <div className="lg:w-1/2">
          <h3 className="max-w-135 text-[clamp(20px,3vw,28px)] font-normal leading-tight">Run a more efficient, flexible,and digitally connected corebanking system</h3>
          <p className="mt-12 font-bold">What you will get:</p>
          <CheckList columns items={coreFeatures} />
        </div>
      </SectionShell>

      <DarkCta backTitle="CB7" body="CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations" />
    </section>
  )
}

export default CoreBankingSection
