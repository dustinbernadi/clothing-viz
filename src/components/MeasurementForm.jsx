import { useCallback } from 'react'
import { defaultMeasurements } from '../utils/bodyCalculations'

const fields = [
  { key: 'height', label: 'Height', min: 140, max: 220, step: 1 },
  { key: 'chest', label: 'Chest', min: 70, max: 140, step: 1 },
  { key: 'waist', label: 'Waist', min: 60, max: 130, step: 1 },
  { key: 'hip', label: 'Hip', min: 70, max: 150, step: 1 },
  { key: 'shoulderWidth', label: 'Shoulder', min: 35, max: 50, step: 0.5 },
  { key: 'armLength', label: 'Arm', min: 40, max: 85, step: 1 },
  { key: 'legLength', label: 'Leg', min: 50, max: 110, step: 1 },
]

export default function MeasurementForm({ measurements, onChange }) {
  const handleChange = useCallback(
    (key, value) => {
      const num = value === '' ? '' : Number(value)
      onChange((prev) => ({ ...prev, [key]: num }))
    },
    [onChange]
  )

  const handleBlur = useCallback(
    (key, min, max) => {
      onChange((prev) => {
        const val = Number(prev[key])
        if (isNaN(val) || val < min) return { ...prev, [key]: min }
        if (val > max) return { ...prev, [key]: max }
        return prev
      })
    },
    [onChange]
  )

  return (
    <div className="bg-white rounded-lg p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Measurements</h2>
        <button
          type="button"
          onClick={() => onChange(defaultMeasurements)}
          className="text-sm text-[#808080] hover:text-[#1A1A1A] transition-colors cursor-pointer bg-transparent border-none"
        >
          Reset to defaults
        </button>
      </div>

      <p className="text-sm text-[#808080] mb-4">Enter your body measurements in cm</p>

      <div className="grid grid-cols-2 gap-4">
        {fields.map(({ key, label, min, max, step }) => (
          <div key={key}>
            <label htmlFor={key} className="block text-sm font-medium text-[#1A1A1A] mb-1">
              {label} <span className="text-[#808080] font-normal">({min}–{max} cm)</span>
            </label>
            <input
              id={key}
              type="number"
              min={min}
              max={max}
              step={step}
              value={measurements[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              onBlur={() => handleBlur(key, min, max)}
              className="w-full px-3 py-2 text-base border border-[#E0E0E0] rounded transition-[border-color] duration-150 focus:outline-none focus:border-[#1A1A1A] focus:shadow-[0_0_0_2px_rgba(0,0,0,0.05)]"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
