export default function AsanaCard({ asana }) {
  return (
    <div className="bg-gray-800 rounded-2xl p-5 flex flex-col gap-2 hover:bg-gray-700 transition-colors">
      <div className="flex items-start justify-between">
        <h3 className="text-lg font-semibold">{asana.name}</h3>
        <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full">
          {asana.difficulty}
        </span>
      </div>
      <p className="text-sm text-gray-400 italic">{asana.sanskrit}</p>
      <p className="text-sm text-gray-300">{asana.benefit}</p>
    </div>
  )
}