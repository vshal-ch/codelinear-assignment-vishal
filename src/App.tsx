import ScrollingBar from './components/ScrollingBar'
import CoreBankingSection from './components/sections/CoreBankingSection'
import DigitalBankingSection from './components/sections/DigitalBankingSection'
import HeroSection from './components/sections/HeroSection'
import ResourcesAndFooterSection from './components/sections/ResourcesAndFooterSection'
import SolutionsSection from './components/sections/SolutionsSection'

function App() {
  return (
    <main className="overflow-hidden bg-[#000d12] font-sans text-[#e9f4f9]">
      <HeroSection />
      <SolutionsSection />
      <CoreBankingSection />
      <ScrollingBar />
      <DigitalBankingSection />
      <ResourcesAndFooterSection />
    </main>
  )
}

export default App
