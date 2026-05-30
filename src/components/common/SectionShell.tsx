import type { ReactNode } from 'react'
import { cn } from '../../utils/classNames'

interface SectionShellProps {
  children: ReactNode
  className?: string
}

function SectionShell({ children, className }: SectionShellProps) {
  return <div className={cn('mx-auto w-[min(1280px,calc(90%-40px))] lg:w-[min(1280px,calc(100%-96px))]', className)}>{children}</div>
}

export default SectionShell

