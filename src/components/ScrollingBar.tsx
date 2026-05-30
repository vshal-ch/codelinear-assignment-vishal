import starVector from '../assets/star.svg'

const marqueeItems = [
    { type: 'star', label: 'star' },
    { type: 'brand', label: 'N7' },
    { type: 'star', label: 'star' },
    { type: 'text', label: 'Say' },
    { type: 'text', label: '👋' },
    { type: 'text', label: 'to the new way of banking' },
    { type: 'star', label: 'star' },
    { type: 'brand', label: 'CB7' },
    { type: 'star', label: 'star' },
    { type: 'text', label: 'Say' },
    { type: 'text', label: '👋' },
    { type: 'text', label: 'to the new way of banking' },
]

function MarqueeGroup({ hidden = false }: { hidden?: boolean }) {
    return (
        <div className="flex shrink-0 items-center gap-6 pr-6 sm:gap-10 sm:pr-10" aria-hidden={hidden}>
            {marqueeItems.map((item, index) =>
                item.type === 'star' ? (
                    <img className="size-8 shrink-0 sm:size-10" src={starVector} alt="" key={`${item.type}-${index}`} />
                ) : (
                    <span className={item.type === 'brand' ? 'font-normal text-[#0077ff]' : ''} key={`${item.label}-${index}`}>
                        {item.label}
                    </span>
                ),
            )}
        </div>
    )
}

function ScrollingBar() {
    return (
        <div className="flex min-h-24 w-full items-center overflow-hidden bg-white text-[clamp(30px,4.4vw,48px)] font-medium whitespace-nowrap text-[#00141a]">
            <div className="flex w-max animate-marquee will-change-transform">
                <MarqueeGroup />
                <MarqueeGroup hidden />
            </div>
        </div>
    )
}


export default ScrollingBar
