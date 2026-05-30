import FooterSection from './FooterSection'
import InsightsSection from './InsightsSection'

function ResourcesAndFooterSection() {
  return (
    <section className="relative bg-[#000d12] py-24">
      <div className="absolute left-0 top-[5%] hidden h-200 w-200 -translate-x-1/5 bg-[radial-gradient(circle_at_50%_50%,#00cffd20,#0015ce00_15rem)] lg:block" />
      <div className="absolute bottom-0 right-0 hidden h-200 w-200 -translate-x-1/5 translate-y-1/2 bg-[radial-gradient(circle_at_50%_50%,#00cffd20,#0015ce00_15rem)] lg:block" />
      <InsightsSection />
      <FooterSection />
    </section>
  )
}

export default ResourcesAndFooterSection
