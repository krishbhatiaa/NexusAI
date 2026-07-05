import { useState } from 'react'
import { X } from 'lucide-react'
import { NODE_CATALOG } from '@/types/node-catalog.types'
import type { Node } from 'reactflow'
import type { WorkflowNodeData } from '@/types/workflow.types'
import { useWorkflowStore } from '@/stores/workflowStore'

interface Props {
  nodeId: string
  nodes: Node<WorkflowNodeData>[]
  onUpdate: (id: string, data: Partial<WorkflowNodeData>) => void
}

export function PropertiesPanel({ nodeId, nodes, onUpdate }: Props) {
  const { selectNode } = useWorkflowStore()
  const node = nodes.find((n) => n.id === nodeId)
  if (!node) return null

  const catalog = NODE_CATALOG.find((n) => n.type === node.data.type)
  const config = node.data.config ?? {}

  const handleConfigChange = (key: string, value: string) => {
    onUpdate(nodeId, { config: { ...config, [key]: value } })
  }

  return (
    <div className="w-72 bg-surface-900 border-l border-white/[0.06] flex flex-col flex-shrink-0">
      <div className="p-4 border-b border-white/[0.06] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">{catalog?.icon}</span>
          <div>
            <h2 className="text-white text-sm font-semibold">{node.data.label}</h2>
            <p className="text-gray-500 text-xs">{node.data.type}</p>
          </div>
        </div>
        <button onClick={() => selectNode(null)} className="text-gray-500 hover:text-white transition-colors p-1">
          <X size={16} />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Node Label</label>
          <input
            value={node.data.label}
            onChange={(e) => onUpdate(nodeId, { label: e.target.value })}
            className="input"
          />
        </div>

        {Object.entries(config).map(([key, value]) => (
          <div key={key}>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
              {key.replace(/([A-Z])/g, ' $1').trim()}
            </label>
            {key === 'model' ? (
              <select
                value={String(value)}
                onChange={(e) => handleConfigChange(key, e.target.value)}
                className="input"
              >
                {node.data.type === 'OPENAI' && (
                  <>
                    <option value="gpt-4o">GPT-4o</option>
                    <option value="gpt-4o-mini">GPT-4o Mini</option>
                    <option value="gpt-4-turbo">GPT-4 Turbo</option>
                    <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                  </>
                )}
                {node.data.type === 'CLAUDE' && (
                  <>
                    <option value="claude-opus-4-6">Claude Opus 4.6</option>
                    <option value="claude-sonnet-4-6">Claude Sonnet 4.6</option>
                    <option value="claude-haiku-4-5-20251001">Claude Haiku 4.5</option>
                  </>
                )}
                {node.data.type === 'GEMINI' && (
                  <>
                    <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
                    <option value="gemini-1.5-flash">Gemini 1.5 Flash</option>
                  </>
                )}
              </select>
            ) : typeof value === 'number' ? (
              <input type="number" value={String(value)}
                onChange={(e) => handleConfigChange(key, e.target.value)}
                step={key.includes('temperature') ? 0.1 : 1}
                min={0} max={key.includes('temperature') ? 2 : undefined}
                className="input"
              />
            ) : (
              <input type="text" value={String(value ?? '')}
                onChange={(e) => handleConfigChange(key, e.target.value)}
                className="input"
              />
            )}
          </div>
        ))}

        <div className="pt-2 border-t border-white/[0.06]">
          <p className="text-xs text-gray-600 font-semibold uppercase tracking-wider mb-2">Connections</p>
          <div className="space-y-1">
            {catalog?.inputs.map((inp) => (
              <div key={inp.id} className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-blue-500" />
                <span>In: {inp.label} ({inp.type})</span>
              </div>
            ))}
            {catalog?.outputs.map((out) => (
              <div key={out.id} className="flex items-center gap-2 text-xs text-gray-500">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <span>Out: {out.label} ({out.type})</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
