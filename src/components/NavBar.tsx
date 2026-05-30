import { ChevronDown, Menu, X } from 'lucide-react'
import { useState } from 'react'
import Button from './common/Button'

const navItems = [
  { label: 'Solutions', hasMenu: true },
  { label: 'Resources', hasMenu: true },
  { label: 'About Us' },
]

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[min(710px,calc(100%-40px))] -translate-x-1/2 rounded-xl border border-white/5 bg-[#2f2f2f]/10 px-2 py-2 shadow-2xl shadow-black/25 backdrop-blur-xl md:top-8">
      <div className="flex min-h-9 items-center justify-between gap-4">
        <a className="text-2xl font-medium leading-none tracking-normal text-[#e9f4f9] transition-colors duration-200 hover:text-white" href="#">
          N7
        </a>

        <nav className="hidden items-center gap-6 font-mono text-[11px] uppercase leading-none text-[#e9f4f9] md:flex">
          {navItems.map((item) => (
            <a className="text-sm group inline-flex items-center gap-1 transition-colors duration-200 hover:text-[#00b4fd]" href="#" key={item.label}>
              {item.label}
              {item.hasMenu && <ChevronDown className="size-6 mb-0.5 transition-transform duration-200 group-hover:translate-y-0.5" strokeWidth={1} />}
            </a>
          ))}
        </nav>

        {/* <a
          className="hidden min-w-40 rounded-md border border-[#e9f4f9] px-6 py-2 text-center font-mono text-[11px] uppercase leading-none text-[#e9f4f9] transition-all duration-200 hover:border-[#003ACE] hover:text-[#003ACE] hover:bg-white md:inline-flex md:justify-center"
          href="#"
        >
          Request Demo
        </a> */}
        <div className='hidden md:inline-flex'>

          <Button
            variant='outline' >Request Demo</Button>

        </div>
        <button
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          className="inline-grid size-9 place-items-center rounded-md border border-white/15 text-[#e9f4f9] transition-colors duration-200 hover:border-[#00b4fd] hover:text-[#00b4fd] md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          type="button"
        >
          {isOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      <div className={`grid transition-[grid-template-rows,opacity] duration-300 md:hidden ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-1 pt-3 font-mono text-xs uppercase text-[#e9f4f9]">
            {navItems.map((item) => (
              <a className="flex items-center justify-between rounded-lg px-2 py-3 transition-colors duration-200 hover:bg-white/10 hover:text-[#00b4fd]" href="#" key={item.label}>
                {item.label}
                {item.hasMenu && <ChevronDown className="size-3" />}
              </a>
            ))}
          <Button
            variant='outline' >Request Demo</Button>

          </nav>
        </div>
      </div>
    </header>
  )
}

export default NavBar
