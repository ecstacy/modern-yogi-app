import { useState } from "react"
import { asanas, categories } from "../data/asanas"
import AsanaCard from "../components/AsanaCard"

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("all")

  const filtered = activeCategory === "all"
    ? asanas
    : asanas.filter(a => a.category === activeCategory)

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-2">Modern Yogi</h1>
      <p className="text-gray-400 mb-8">Browse asanas by muscle group</p>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === "all" ? "bg-white text-gray-950" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
        >
          All
        </button>
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat.id ? "bg-white text-gray-950" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map(asana => (
          <AsanaCard key={asana.id} asana={asana} />
        ))}
      </div>
    </div>
  )
}