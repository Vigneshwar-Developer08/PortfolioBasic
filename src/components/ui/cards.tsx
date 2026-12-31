import { useState, type CSSProperties } from 'react'
import { cn } from '@/lib/utils'

export interface CardItem {
  id: string | number
  title: string
  subtitle: string
  imageUrl: string
}

export interface HoverRevealCardsProps {
  items: CardItem[]
  className?: string
  cardClassName?: string
  onSelect?: (item: CardItem) => void
}

const HoverRevealCards = ({
  items,
  className,
  cardClassName,
  onSelect,
}: HoverRevealCardsProps) => {
  const [activeCardId, setActiveCardId] = useState<CardItem['id'] | null>(null)

  return (
    <div
      role="list"
      className={cn(
        'group grid w-full grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4',
        className,
      )}
    >
      {items.map((item) => {
        const style: CSSProperties = {
          backgroundImage: `url("${item.imageUrl}")`,
        }
        const isActive = activeCardId === item.id

        return (
          <div
            key={item.id}
            role="listitem"
            className="group/card"
            onMouseEnter={() => setActiveCardId(item.id)}
            onMouseLeave={() => setActiveCardId(null)}
          >
            <button
              type="button"
              aria-label={`View ${item.title}, ${item.subtitle}`}
              aria-haspopup="dialog"
              onFocus={() => setActiveCardId(item.id)}
              onBlur={() => setActiveCardId(null)}
              onClick={() => onSelect?.(item)}
              className={cn(
                'relative h-40 w-full cursor-pointer overflow-hidden rounded-xl bg-cover bg-center text-left shadow-md transition-all duration-300 ease-in-out sm:h-48',
                activeCardId !== null && !isActive && 'scale-[0.98] opacity-55 blur-[1px]',
                isActive && 'z-10 scale-[1.02] opacity-100 blur-none shadow-xl',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
                'motion-reduce:transition-none',
                cardClassName,
              )}
              style={style}
            >
              <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <span className="absolute bottom-0 left-0 p-4 text-white sm:p-5">
                <span className="block text-[10px] font-medium uppercase tracking-[0.18em] opacity-80">
                  {item.subtitle}
                </span>
                <span className="mt-1 block text-lg font-semibold">{item.title}</span>
                <span className={cn(
                  'mt-1 block text-xs font-medium transition-opacity duration-200',
                  isActive ? 'opacity-100' : 'opacity-0',
                )}>
                  View project
                </span>
              </span>
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default HoverRevealCards
