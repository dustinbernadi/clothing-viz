import { useState } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useClothingState } from './hooks/useClothingState'
import { defaultMeasurements } from './utils/bodyCalculations'
import BodySVG from './components/BodySVG'
import ClothingSVG from './components/ClothingSVG'
import SVGViewer from './components/SVGViewer'
import ClothingSelector from './components/ClothingSelector'
import MeasurementForm from './components/MeasurementForm'

function App() {
  const [measurements, setMeasurements] = useLocalStorage('clothing-viz-measurements', defaultMeasurements)
  const { items, toggleItem, setColor } = useClothingState()
  const [view, setView] = useState('front')

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <div className="max-w-[1600px] mx-auto p-8 grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-8">
        <div>
          <h1 className="text-2xl font-semibold mb-2">Outfit Visualizer</h1>
          <p className="text-sm text-[#808080] mb-6">Adjust your measurements and try on outfits</p>

          <MeasurementForm measurements={measurements} onChange={setMeasurements} />
          <ClothingSelector items={items} onToggle={toggleItem} onColorChange={setColor} />
        </div>

        <div>
          <SVGViewer view={view} onViewChange={setView}>
            <BodySVG measurements={measurements} view={view} />
            {items
              .filter((item) => item.enabled)
              .map((item) => (
                <ClothingSVG
                  key={item.id}
                  type={item.type}
                  measurements={measurements}
                  color={item.color}
                  view={view}
                />
              ))}
          </SVGViewer>
        </div>
      </div>
    </div>
  )
}

export default App
