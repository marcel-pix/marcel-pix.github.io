import { useEffect, useRef } from 'react'
import type { MutableRefObject } from 'react'
export type PointerPosition = { x: number; y: number; enabled: boolean }
export function usePointerTracking(): MutableRefObject<PointerPosition> {
  const pointer = useRef<PointerPosition>({ x: 0, y: 0, enabled: false })
  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    pointer.current.enabled = finePointer.matches
    const move = (event: PointerEvent) => {
      if (!finePointer.matches) return
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1
      pointer.current.y = -(event.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return pointer
}
