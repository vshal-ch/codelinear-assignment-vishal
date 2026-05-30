import { solutions } from '../../data/content'
import Button from '../common/Button'
import LinkArrow from '../common/LinkArrow'
import SectionShell from '../common/SectionShell'

function SolutionsSection() {
  return (
    <section className="relative bg-[radial-gradient(circle_at_75%_8%,rgba(0,106,255,0.22),transparent_28rem),#000d12] py-20 lg:pb-32">
      <SectionShell className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-28">
        <div className="flex flex-col items-start gap-12">
          <h2 className="max-w-md text-[clamp(34px,4vw,48px)] font-normal leading-[1.18]">All of our solutions are tailor-made to your needs</h2>
          <Button variant="outline">Request Demo</Button>
        </div>

        <div className="grid gap-x-24 gap-y-16 md:grid-cols-2">
          {solutions.map((solution) => (
            <article className="group relative min-h-61.25" key={solution.title}>
              <img src={`/images/icons/${solution.icon}`} alt="" />
              {solution.tag && <em className="absolute right-0 top-6 font-mono text-xs not-italic text-[#e9f4f9]/70">{solution.tag}</em>}
              <h3 className="mt-7 text-2xl font-normal">{solution.title}</h3>
              <p className="mt-8 max-w-75 text-base leading-snug text-[#e9f4f9]/70">{solution.body}</p>
              <LinkArrow className="mt-6">Learn More</LinkArrow>
            </article>
          ))}
        </div>
      </SectionShell>
      <div className="absolute left-[968.64px] pointer-events-none top-[447.5px] h-[556.77px] w-[556.77px] bg-linear-to-br from-[#00B4FD] to-[#003ACE] opacity-10 blur-[100px] [background-gradient-angle:103.43deg]" />
    </section>
  )
}

export default SolutionsSection

