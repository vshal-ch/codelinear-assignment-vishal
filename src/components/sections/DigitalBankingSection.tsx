import bgVector from '../../assets/bg-vector.svg'
import { digitalFeatures } from '../../data/content'
import Button from '../common/Button'
import CheckList from '../common/CheckList'
import DarkCta from '../common/DarkCta'
import LinkArrow from '../common/LinkArrow'
import SectionShell from '../common/SectionShell'

const digitalImages = ['/images/digital-banking-1.png', '/images/digital-banking-2.png', '/images/digital-banking-3.png'] as const

function DigitalBankingSection() {
  const [regulatoryFeature, legacyFeature, branchlessFeature] = digitalFeatures

  return (
    <section className="relative overflow-hidden bg-[#eaf7fc] py-20 text-[#00141a] lg:py-24">
      <span className="absolute left-[25%] top-3 hidden text-[450px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(0,119,255,0.30)] lg:block">N7</span>
      <div className="absolute bottom-[10%] left-0 hidden h-200 w-200 -translate-x-1/2 bg-[radial-gradient(circle_at_50%_50%,#00cffd20,#0015ce00_15rem)] lg:block" />
      <div className="absolute bottom-[7%] right-0 hidden translate-x-2/5 text-[1200px] font-bold leading-none text-transparent [-webkit-text-stroke:1px_rgba(0,119,255,0.30)] lg:block">7</div>

      <SectionShell className="flex flex-col gap-12 lg:flex-row items-center lg:items-start">
        <div className="lg:max-w-100 lg:flex-4">
          <h2 className="text-[clamp(34px,4vw,48px)] font-normal leading-[1.18]">Digital banking out-of-the-box</h2>
          <p className="mt-5 max-w-107.5 text-base leading-snug text-[#00141a]/75">N7 helps your financial institution improve the client experience, automate and optimize procedures</p>
          <div className="mt-8 flex flex-col items-start lg:flex-6">
            <Button>Request Demo</Button>
            <LinkArrow className="mt-5 block w-max">Learn More</LinkArrow>
          </div>
          <div className="absolute left-0 top-1/5">
            <img src={bgVector} width={400} alt="" />
          </div>
        </div>

        <div className="flex flex-col gap-32 lg:flex-6 lg:pr-12">
          <SectionShell className="relative z-10 flex w-full flex-col lg:w-fit lg:flex-row lg:gap-20">
            <div className="relative flex flex-col items-center gap-16 lg:flex-6 lg:flex-row lg:justify-end">
              <img src={digitalImages[0]} alt="Digital banking account overview" />
              <div className="absolute inset-0 hidden w-full bg-[radial-gradient(circle_at_65%_50%,#ffc13b21,transparent_18rem)] lg:block" />
              <DigitalFeatureCopy feature={regulatoryFeature} />
            </div>
          </SectionShell>

          <SectionShell className="relative z-10 max-w-195">
            <div className="flex w-full flex-col-reverse items-center justify-end gap-16 lg:flex-row">
              <DigitalFeatureCopy feature={legacyFeature} />
              <img src={digitalImages[1]} alt="Digital banking spending analytics" />
            </div>
          </SectionShell>

          <SectionShell className="relative z-10 flex max-w-195">
            <div className="relative flex flex-col items-center gap-16 lg:flex-6 lg:flex-row lg:justify-end">
              <img src={digitalImages[2]} alt="Digital banking profile settings" />
              <DigitalFeatureCopy feature={branchlessFeature} />
            </div>
          </SectionShell>
        </div>
      </SectionShell>

      <div className="mt-16">
        <DarkCta backTitle="N7" body="N7 helps your financial institution improve the client experience, automate and optimize procedures." />
      </div>
    </section>
  )
}

function DigitalFeatureCopy({ feature }: { feature: (typeof digitalFeatures)[number] }) {
  return (
    <div className="lg:max-w-60">
      <h3 className="max-w-97.5 font-archivo text-[16px] font-semibold leading-tight">{feature.title}</h3>
      <p className="mt-5 max-w-107.5 text-sm leading-snug text-[#00141a]/75">{feature.body}</p>
      <CheckList items={feature.points} />
    </div>
  )
}

export default DigitalBankingSection

