import { peepPaths } from '../utils/bodyTemplates'

export default function BodySVG({ measurements: _m, view = 'front' }) {
  return (
    <g>
      <path d={peepPaths.skin} fill="#D4A574" />
      {view !== 'side' && (
        <path d={peepPaths.outline} fill="none" stroke="#000" strokeWidth="12" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  )
}
