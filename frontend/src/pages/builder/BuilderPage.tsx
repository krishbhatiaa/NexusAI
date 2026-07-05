import { useCallback, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ReactFlow, {
  Background, Controls, MiniMap, BackgroundVariant,
  addEdge, useNodesState, useEdgesState,
  type Connection, type NodeTypes, Panel,
} from 'reactflow'
import 'reactflow/dist/style.css'
import { useWorkflow, useUpdateWorkflow, useExecuteWorkflow } from '@/hooks/useWorkflow'
import { useWorkflowStore } from '@/stores/workflowStore'
import { NodePalette } from '@/components/panels/NodePalette'
import { PropertiesPanel } from '@/components/panels/PropertiesPanel'
import { NexusNode } from '@/components/nodes/NexusNode'
import { Save, Play, ArrowLeft, Loader2 } from 'lucide-react'
import type { WorkflowNodeData } from '@/types/workflow.types'
import { NODE_CATALOG } from '@/types/node-catalog.types'
import type { Node } from 'reactflow'

const nodeTypes: NodeTypes = { nexusNode: NexusNode }

export function BuilderPage() {
  const { workflowId } = useParams<{ workflowId: string }>()
  const navigate = useNavigate()
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const { data: workflow, isLoading } = useWorkflow(workflowId!)
  const updateWorkflow = useUpdateWorkflow(workflowId!)
  const executeWorkflow = useExecuteWorkflow()

  const { selectedNodeId, selectNode, isDirty, workflowName } = useWorkflowStore()

  const [nodes, setNodes, onNodesChange] = useNodesState<WorkflowNodeData>([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])

  useEffect(() => {
    if (workflow?.definition) {
      setNodes(workflow.definition.nodes as Node<WorkflowNodeData>[] || [])
      setEdges(workflow.definition.edges || [])
    }
  }, [workflow])

  const onConnect = useCallback(
    (connection: Connection) => setEdges((eds) => addEdge({ ...connection, animated: true }, eds)),
    [setEdges]
  )

  const onDrop = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    const nodeType = event.dataTransfer.getData('application/nexusai-node')
    if (!nodeType || !reactFlowWrapper.current) return

    const bounds = reactFlowWrapper.current.getBoundingClientRect()
    const catalog = NODE_CATALOG.find((n) => n.type === nodeType)
    if (!catalog) return

    const newNode: Node<WorkflowNodeData> = {
      id: `${nodeType}-${Date.now()}`,
      type: 'nexusNode',
      position: {
        x: event.clientX - bounds.left - 75,
        y: event.clientY - bounds.top - 25,
      },
      data: {
        label: catalog.label,
        type: catalog.type,
        category: catalog.category,
        config: { ...catalog.defaultConfig },
        inputs: catalog.inputs.map((i) => i.id),
        outputs: catalog.outputs.map((o) => o.id),
      },
    }
    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const handleSave = () => {
    if (!workflowId || !workflow) return
    updateWorkflow.mutate({
      name: workflowName || workflow.name,
      definition: { nodes, edges },
    })
  }

  const handleRun = () => {
    if (!workflowId) return
    executeWorkflow.mutate(workflowId, {
      onSuccess: (execution) => {
        navigate(`/executions/${workflowId}`)
      },
    })
  }

  if (isLoading) {
    return (
      <div className="w-screen h-screen bg-surface-950 flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-500" size={32} />
      </div>
    )
  }

  return (
    <div className="w-screen h-screen bg-surface-950 flex flex-col">
      {/* Top Bar */}
      <div className="h-14 bg-surface-900 border-b border-white/[0.06] flex items-center px-4 gap-4 flex-shrink-0 z-10">
        <button onClick={() => navigate('/dashboard')} className="btn-ghost !p-2">
          <ArrowLeft size={18} />
        </button>
        <span className="text-gray-600">|</span>
        <span className="text-white font-medium text-sm truncate max-w-[200px]">
          {workflow?.name ?? 'Workflow'}
        </span>
        {isDirty && <span className="text-xs text-amber-400 bg-amber-400/10 border border-amber-400/20 px-2 py-0.5 rounded-full">Unsaved</span>}
        <div className="ml-auto flex items-center gap-2">
          <button onClick={handleSave} disabled={updateWorkflow.isPending}
            className="btn-ghost text-sm border border-white/[0.06] !px-3 !py-1.5">
            <Save size={14} />
            {updateWorkflow.isPending ? 'Saving...' : 'Save'}
          </button>
          <button onClick={handleRun} disabled={executeWorkflow.isPending}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all duration-200 disabled:opacity-50">
            {executeWorkflow.isPending ? <Loader2 size={14} className="animate-spin" /> : <Play size={14} />}
            Run
          </button>
        </div>
      </div>

      {/* Builder Canvas */}
      <div className="flex-1 flex overflow-hidden">
        <NodePalette />
        <div ref={reactFlowWrapper} className="flex-1 relative">
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodeClick={(_, node) => selectNode(node.id)}
            onPaneClick={() => selectNode(null)}
            nodeTypes={nodeTypes}
            fitView
            deleteKeyCode="Delete"
            multiSelectionKeyCode="Shift"
          >
            <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#1e293b" />
            <Controls />
            <MiniMap nodeColor="#6366f1" maskColor="rgba(2,6,23,0.7)" />
            <Panel position="bottom-center">
              <div className="glass rounded-xl px-4 py-2 text-xs text-gray-500">
                {nodes.length} nodes · {edges.length} connections · Drag nodes from the left panel
              </div>
            </Panel>
          </ReactFlow>
        </div>
        {selectedNodeId && (
          <PropertiesPanel
            nodeId={selectedNodeId}
            nodes={nodes}
            onUpdate={(id, data) => {
              setNodes((nds) => nds.map((n) => n.id === id ? { ...n, data: { ...n.data, ...data } } : n))
            }}
          />
        )}
      </div>
    </div>
  )
}
