import type { ComponentType } from 'react'

export interface CurvedLoopProps {
  marqueeText?: string
  speed?: number
  className?: string
  curveAmount?: number
  direction?: 'left' | 'right'
  interactive?: boolean
  pauseOnHover?: boolean
  color?: string
  edgeFade?: number
  shape?: 'arc' | 'wave' | 'circle' | 'line'
  fontSize?: number
  fontWeight?: number | string
  letterSpacing?: number
  outline?: boolean
  separator?: string
  separatorColor?: string
  scrollBoost?: number
}

declare const CurvedLoop: ComponentType<CurvedLoopProps>
export default CurvedLoop
