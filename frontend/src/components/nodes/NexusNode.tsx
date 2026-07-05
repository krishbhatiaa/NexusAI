import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { NODE_CATALOG } from '@/types/node-catalog.types'
import { cn } from '@/utils/cn'
import type { WorkflowNodeData } from '@/types/workflow.types'

/**
 * NexusNode — Universal React Flow node component
 *
 * Every node type in NexusAI (LLM, Logic, Data, Output) renders
 * through this single component. The visual appearance is driven
 * by the node's category (color, icon, border) from NODE_CATALOG.
 *
 * This pattern (one component + data-driven appearance) is more
 * maintainable than 20 separate node components.
 */
export const NexusNode = memo(({ data, selected }: NodeProps<WorkflowNodeData>) => {
  const catalog = NODE_CATALOG.find((n) => n.type === data.type)
  const color = catalog?.color ?? '#6b7280'
  const bgColor = catalog?.bgColor ?? '#1f2937'
  const icon = catalog?.icon ?? '⚡'
  const inputs = catalog?.inputs ?? []
  const outputs = catalog?.outputs ?? []

  return (
    <div
      className={cn(
        'min-w-[160px] rounded-xl border-2 shadow-lg transition-all',
        selected && 'ring-2 ring-offset-2 ring-offset-gray-950'
      )}
      style={{
        backgroundColor: bgColor,
        borderColor: selected ? color : `${color}60`,
        boxShadow: selected ? `0 0 0 2px ${color}40` : undefined,
      }}
    >
      {/* Input handles */}
      {inputs.map((input, i) => (
        <Handle
          key={input.id}
          type="target"
          position={Position.Left}
          id={input.id}
          style={{ top: inputs.length === 1 ? '50%' : `${((i + 1) / (inputs.length + 1)) * 100}%`, background: color }}
          className="!w-3 !h-3 !border-2 !border-gray-900"
        />
      ))}

      {/* Header */}
      <div className="flex items-center gap-2 px-3 py-2.5 border-b"
        style={{ borderColor: `${color}30` }}>
        <span className="text-base">{icon}</span>
        <span className="text-white text-xs font-semibold truncate">{data.label}</span>
      </div>

      {/* Category badge */}
      <div className="px-3 py-2">
        <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full"
          style={{ color, backgroundColor: `${color}20` }}>
          {data.category}
        </span>
      </div>

      {/* Output handles */}
      {outputs.map((output, i) => (
        <Handle
          key={output.id}
          type="source"
          position={Position.Right}
          id={output.id}
          style={{ top: outputs.length === 1 ? '50%' : `${((i + 1) / (outputs.length + 1)) * 100}%`, background: color }}
          className="!w-3 !h-3 !border-2 !border-gray-900"
        />
      ))}
    </div>
  )
})

NexusNode.displayName = 'NexusNode'
