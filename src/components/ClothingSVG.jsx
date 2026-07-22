import { computeCanvasDimensions } from '../utils/bodyCalculations'

const CX = 822.5
const SHIRT_TOP = 561
const SHIRT_BOTTOM = 985
const PANTS_TOP = 985
const PANTS_BOTTOM = 1926
const DRESS_TOP = 561
const DRESS_BOTTOM = 1400

function Shirt({ dims, color }) {
  const h = SHIRT_BOTTOM - SHIRT_TOP
  const w = dims.torsoWidth * 0.7

  return (
    <rect
      x={CX - w / 2}
      y={SHIRT_TOP}
      width={w}
      height={h}
      fill={color}
      opacity="0.95"
      rx="12"
    />
  )
}

function Pants({ dims, color }) {
  const h = PANTS_BOTTOM - PANTS_TOP
  const w = dims.legWidth * 1.5
  const gap = 8

  return (
    <g>
      <rect
        x={CX - w - gap}
        y={PANTS_TOP}
        width={w}
        height={h}
        fill={color}
        opacity="0.95"
        rx="8"
      />
      <rect
        x={CX + gap}
        y={PANTS_TOP}
        width={w}
        height={h}
        fill={color}
        opacity="0.95"
        rx="8"
      />
    </g>
  )
}

function Dress({ dims, color }) {
  const h = DRESS_BOTTOM - DRESS_TOP
  const topW = dims.torsoWidth * 0.7
  const bottomW = dims.torsoWidth * 0.85

  return (
    <path
      d={`M ${CX - topW / 2} ${DRESS_TOP} L ${CX + topW / 2} ${DRESS_TOP} L ${CX + bottomW / 2} ${DRESS_TOP + h} L ${CX - bottomW / 2} ${DRESS_TOP + h} Z`}
      fill={color}
      opacity="0.95"
    />
  )
}

const clothingComponents = { shirt: Shirt, pants: Pants, dress: Dress }

export default function ClothingSVG({ type, measurements, color, view: _v = 'front' }) {
  const dims = computeCanvasDimensions(measurements)
  const Component = clothingComponents[type]

  if (!Component) return null

  return <Component dims={dims} color={color} />
}
