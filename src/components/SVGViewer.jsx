export default function SVGViewer({ view, onViewChange, children }) {
  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white border border-[#E0E0E0] rounded-lg overflow-hidden aspect-[2/3] flex items-center justify-center shadow-sm">
        <svg viewBox="0 0 1645 2532" preserveAspectRatio="xMidYMid meet" className="block w-full h-full max-w-full">
          {children}
        </svg>
      </div>

      <div className="flex gap-2 flex-wrap">
        {['front', 'side'].map((v) => (
          <button
            key={v}
            onClick={() => onViewChange(v)}
            className={`flex-1 min-w-[80px] px-2 py-1.5 text-sm rounded cursor-pointer border transition-all duration-150 ${
              view === v
                ? 'bg-black text-white border-black'
                : 'bg-white text-[#1A1A1A] border-[#E0E0E0] hover:border-[#1A1A1A]'
            }`}
          >
            {v === 'front' ? 'Front' : 'Side'}
          </button>
        ))}
      </div>
    </div>
  )
}
