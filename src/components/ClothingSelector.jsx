const clothingLabels = {
  shirt: 'Shirt',
  pants: 'Pants',
  dress: 'Dress',
}

export default function ClothingSelector({ items, onToggle, onColorChange }) {
  return (
    <div className="bg-white rounded-lg p-6 shadow-sm mt-6">
      <h2 className="text-lg font-semibold mb-2">Clothing</h2>
      <p className="text-sm text-[#808080] mb-4">Select items and customize colors</p>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-md text-center cursor-pointer border-2 transition-all duration-150 ${
              item.enabled
                ? 'border-black bg-white shadow-md'
                : 'border-[#E0E0E0] bg-[#FAFAFA] hover:border-[#1A1A1A] hover:bg-white'
            }`}
            onClick={() => onToggle(item.id)}
          >
            <div className="text-sm font-semibold mb-2 text-[#1A1A1A]">
              {clothingLabels[item.type] || item.type}
            </div>

            <input
              type="color"
              value={item.color}
              onChange={(e) => {
                e.stopPropagation()
                onColorChange(item.id, e.target.value)
              }}
              className="w-full h-10 border-none rounded cursor-pointer"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
