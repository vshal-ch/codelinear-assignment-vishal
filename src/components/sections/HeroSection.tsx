import { trustedLogoNames } from '../../data/content'
import Button from '../common/Button'
import SectionShell from '../common/SectionShell'
import NavBar from '../NavBar'
import RotatingImage from '../RotatingImage'

function HeroSection() {
  return (
    <section className="min-h-202.75 bg-[#000d12] pt-32 md:pt-36">
      <NavBar />
      <SectionShell className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(390px,1.05fr)] lg:gap-16">
        <div>
          <h1 className="max-w-165 text-[clamp(38px,5.4vw,58px)] font-medium leading-[1.18]">The new foundation of modern banking</h1>
          <p className="mt-5 max-w-97.5 text-base leading-snug text-[#e9f4f9]/70">We drive innovation and growth, provide seamless customer experience and operational excellence</p>
          <div className="mt-12 flex flex-wrap gap-5">
            <Button>Request Demo</Button>
            <Button variant="outline">Contact Us</Button>
          </div>
        </div>

        <div className="relative perspective-[1000px]">
          <div className="absolute right-[25%] h-60 w-60 rounded-full bg-[radial-gradient(circle,#0077E6,transparent_100%)] blur-xl lg:-top-8 lg:h-100 lg:w-100" />
          <RotatingImage imgSrc="/images/hero-section.png" />
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-[#586e84] lg:col-span-2 lg:mt-4">
          <span className="w-full text-base text-[#e9f4f9]/70">Trusted By:</span>
          {trustedLogoNames.map((logoName) => (
            <img src={`/images/logos/${logoName}.svg`} alt={`${logoName} logo`} key={logoName} />
          ))}
        </div>
      </SectionShell>
    </section>
  )
}

export default HeroSection

