import type { ReactNode } from 'react'
import { cn } from '../../utils/classNames'

type ButtonVariant = 'primary' | 'outline'

interface ButtonProps {
  children: ReactNode
  className?: string
  variant?: ButtonVariant
}

const variantClassNames: Record<ButtonVariant, string> = {
  primary: 'border-transparent bg-transparent text-white shadow-lg shadow-[#003ace]/20 hover:text-[#003ACE]',
  outline: 'border border-[1.5px] border-current bg-transparent text-current hover:border-[#003ACE] hover:bg-white hover:text-[#003ACE]',
}

function Button({ children, className, variant = 'primary' }: ButtonProps) {
  return (
    <div className={cn('group relative inline-flex overflow-hidden rounded-lg', className)}>
      {variant === 'primary' && <div className="absolute inset-0 bg-linear-to-br from-[#00b4fd] to-[#003ace]" />}
      {variant === 'primary' && <div className="absolute inset-0 bg-white opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100" />}

      <button
        className={cn(
          'relative z-10 inline-flex h-12 w-full min-w-37.5 items-center justify-center rounded-lg px-7 font-mono text-[15px] uppercase leading-none transition-colors duration-500 ease-out sm:min-w-47.5',
          variantClassNames[variant],
        )}
        type="button"
      >
        {children}
      </button>
    </div>
  )
}

export default Button

