import { useImageTilt } from '../hooks/useImageTilt'

interface RotatingImageProps {
    alt?: string
    imgSrc: string
}

function RotatingImage({ alt = 'Banking dashboard preview', imgSrc }: RotatingImageProps) {
    const { imageRef, resetTilt, updateTilt } = useImageTilt()
    
    return (
        <div
            className="perspective-[1000px] cursor-pointer transition-transform duration-200 active:scale-95"
            onMouseLeave={resetTilt}
            onMouseMove={updateTilt}
        >
            <img
                ref={imageRef}
                src={imgSrc}
                alt={alt}
                className="relative ml-auto block w-[min(100%,610px)] transform-[rotateX(var(--rotate-x,0deg))_rotateY(var(--rotate-y,0deg))] transition-transform duration-200 ease-out will-change-transform"
            />
        </div>
    )
}

export default RotatingImage
