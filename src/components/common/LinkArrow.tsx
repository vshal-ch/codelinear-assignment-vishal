import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '../../utils/classNames'

interface LinkArrowProps {
  children: ReactNode
  className?: string
}

function LinkArrow({ children, className }: LinkArrowProps) {
  return (
    <a
      className={cn(
        'group relative inline-flex items-center gap-2 font-mono text-[12px] uppercase leading-relaxed text-[#00b4fd] transition-colors duration-200 hover:text-[#45caff]',
        'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-6 after:bg-[#00b4fd] after:transition-all after:duration-300',
        'hover:after:w-full group-hover:after:bg-[#45caff]',
        className
      )}
      href="#"
    >
      <span className="pb-0.5">{children}</span>
      <ArrowRight className="size-3 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
  )
}

export default LinkArrow

