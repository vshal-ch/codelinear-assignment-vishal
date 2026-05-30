import { Check } from 'lucide-react'
import { cn } from '../../utils/classNames'

interface CheckListProps {
  columns?: boolean
  items: string[]
}

function CheckList({ columns = false, items }: CheckListProps) {
  return (
    <ul className={cn('mt-6 grid list-none gap-x-10 gap-y-3 p-0', columns && 'sm:grid-cols-2')}>
      {items.map((item) => (
        <li className="relative pl-7 text-sm leading-snug text-current/75" key={item}>
          <span className="absolute left-0 top-0.5 grid size-4 place-items-center rounded-full bg-linear-to-br from-[#00B4FD] to-[#003ACE] text-white">
            <Check className="size-3" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default CheckList

