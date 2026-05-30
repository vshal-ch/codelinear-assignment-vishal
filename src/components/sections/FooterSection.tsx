import { ArrowRight } from 'lucide-react'
import { addresses, footerLinkGroups } from '../../data/content'
import Button from '../common/Button'
import SectionShell from '../common/SectionShell'

function FooterSection() {
  return (
    <>
      <SectionShell className="mb-20 grid min-h-105 items-center gap-10 py-20 lg:grid-cols-[minmax(0,0.9fr)_minmax(360px,1.1fr)]">
        <div>
          <h2 className="max-w-xl text-[clamp(28px,3.8vw,42px)] font-normal leading-[1.18]">Take the full advantage of going paper-less now.</h2>
          <p className="mt-6 max-w-117.5 text-sm leading-relaxed text-[#e9f4f9]/70">CB7 helps your financial institution improve the client experience, automate and optimize procedures, simplify banking operations</p>
        </div>
        <div className="flex flex-wrap gap-5 lg:justify-end">
          <Button variant="outline">Contact Us</Button>
          <Button>Request Demo</Button>
        </div>
      </SectionShell>
      <SectionShell>
        <footer className="mx-auto grid w-[min(1280px,calc(100%-40px))] gap-x-12 gap-y-12 lg:w-[min(1280px,calc(100%-96px))] lg:grid-cols-[1.1fr_repeat(3,1fr)]">
          <div className="-mt-12 self-start bg-linear-to-br from-[#00b4fd] to-[#003ace] bg-clip-text align-text-top text-[clamp(110px,22vw,300px)] font-semibold leading-none text-transparent lg:row-span-2">N7</div>

          {addresses.map(({ city, address }) => (
            <div key={address}>
              <strong className="mb-5 block text-base font-normal">{city}</strong>
              <p className="text-sm text-[#e9f4f9]/70">{address}</p>
            </div>
          ))}

          {footerLinkGroups.map(({ title, links }) => (
            <div key={title}>
              <strong className="mb-5 block text-base font-normal">{title}</strong>
              {links.map((link) => (
                <a className="mt-2 grid max-w-48 grid-cols-[1fr_auto] gap-4 text-sm leading-snug text-[#e9f4f9]/70 transition-colors hover:text-[#00b4fd]" href="#" key={link}>
                  {link}
                  <ArrowRight className="size-3 text-[#00b4fd]" />
                </a>
              ))}
            </div>
          ))}

          <p className="text-xs leading-relaxed text-[#e9f4f9]/30 lg:col-start-2 lg:col-end-5">
            Copyright © 2022 by Linktia Infosystems Limited - [CB7 and N7 as Commercial Brand] - [Registered under the Companies Act 2006 in England and Wales | Number of Incorporation 13100992]
          </p>
        </footer>
      </SectionShell>
    </>
  )
}

export default FooterSection

