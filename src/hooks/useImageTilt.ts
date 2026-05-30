import { useCallback, useRef } from 'react'

const MAX_ROTATION_DEGREES = 50

export function useImageTilt() {
  const imageRef = useRef<HTMLImageElement>(null)

  const resetTilt = useCallback((): void => {
    imageRef.current?.style.setProperty('--rotate-x', '0deg')
    imageRef.current?.style.setProperty('--rotate-y', '0deg')
  }, [])

  const updateTilt = useCallback((event: React.MouseEvent<HTMLDivElement>): void => {
    const image = imageRef.current
    if (!image) return

    const bounds = event.currentTarget.getBoundingClientRect()
    const centerX = bounds.left + bounds.width / 2
    const centerY = bounds.top + bounds.height / 2
    const percentX = (event.clientX - centerX) / bounds.width
    const percentY = (event.clientY - centerY) / bounds.height

    image.style.setProperty('--rotate-x', `${-(percentY * MAX_ROTATION_DEGREES)}deg`)
    image.style.setProperty('--rotate-y', `${percentX * MAX_ROTATION_DEGREES}deg`)
  }, [])

  return {
    imageRef,
    resetTilt,
    updateTilt,
  }
}
