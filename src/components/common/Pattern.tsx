import symbolVector from '../../assets/symbol-vectors.svg'
import { cn } from '../../utils/classNames'

interface PatternProps {
  className?: string
}

function Pattern({ className }: PatternProps) {
  return (
    <div className={cn('grid grid-cols-2 place-items-center justify-center gap-6 gap-x-10 rounded-lg bg-[#08225b] p-7', className)} aria-hidden="true">
      {[0, 1, 2, 3].map((item) => (
        <img src={symbolVector} alt="" key={item} />
      ))}
    </div>
  )
}

export default Pattern

