import { useState } from 'react'
import { Search } from 'lucide-react'
import { NODE_CATALOG } from '@/types/node-catalog.types'
import type { NodeCategory } from '@/types/workflow.types'

const CATEGORIES: { key: NodeCategory | 'ALL'; label: string }[] = [
  { key: 'ALL', label: 'All' },
  { key: 'LLM', label: 'AI/LLM' },
  { key: 'LOGIC', label: 'Logic' },
  { key: 'DATA', label: 'Data' },
  { key: 'WORKFLOW', label: 'Flow' },
  { key: 'OUTPUT', label: 'Output' },
]

export function NodePalette() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<NodeCategory | 'ALL'>('ALL')

  const filtered = NODE_CATALOG.filter((n) => {
    const matchesSearch = n.label.toLowerCase().includes(search.toLowerCase()) ||
      n.description.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = activeCategory === 'ALL' || n.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/nexusai-node', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="w-64 bg-surface-900 border-r border-white/[0.06] flex flex-col flex-shrink-0">
      <div className="p-4 border-b border-white/[0.06]">
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Nodes</h2>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search nodes..."
            className="input !pl-9 !py-2 text-sm"
          />
        </div>
      </div>

      <div className="px-4 py-2 border-b border-white/[0.06] flex gap-1 flex-wrap">
        {CATEGORIES.map((cat) => (
          <button key={cat.key} onClick={() => setActiveCategory(cat.key)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
              activeCategory === cat.key
                ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                : 'text-gray-500 hover:text-white hover:bg-white/[0.04] border border-transparent'
            }`}>
            {cat.label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {filtered.map((node) => (
          <div
            key={node.type}
            draggable
            onDragStart={(e) => onDragStart(e, node.type)}
            className="flex items-center gap-3 p-2.5 rounded-xl border border-transparent hover:border-white/[0.08] hover:bg-white/[0.03] cursor-grab active:cursor-grabbing transition-all group"
          >
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm"
              style={{ backgroundColor: `${node.color}15` }}>
              {node.icon}
            </div>
            <div className="min-w-0">
              <p className="text-white text-xs font-medium truncate">{node.label}</p>
              <p className="text-gray-500 text-[10px] truncate">{node.description}</p>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="text-center text-gray-600 text-sm py-8">No nodes found</p>
        )}
      </div>
    </div>
  )
}
