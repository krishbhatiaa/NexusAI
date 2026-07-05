import { create } from 'zustand'
import type { Node, Edge } from 'reactflow'
import type { WorkflowNodeData } from '@/types/workflow.types'

interface WorkflowStore {
  nodes: Node<WorkflowNodeData>[]
  edges: Edge[]
  selectedNodeId: string | null
  isDirty: boolean
  workflowName: string
  setNodes: (nodes: Node<WorkflowNodeData>[]) => void
  setEdges: (edges: Edge[]) => void
  addNode: (node: Node<WorkflowNodeData>) => void
  removeNode: (id: string) => void
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void
  selectNode: (id: string | null) => void
  markClean: () => void
  setWorkflowName: (name: string) => void
  loadDefinition: (definition: { nodes: Node<WorkflowNodeData>[]; edges: Edge[] }) => void
}

export const useWorkflowStore = create<WorkflowStore>((set) => ({
  nodes: [], edges: [], selectedNodeId: null, isDirty: false, workflowName: 'Untitled Workflow',
  setNodes: (nodes) => set({ nodes, isDirty: true }),
  setEdges: (edges) => set({ edges, isDirty: true }),
  addNode: (node) => set((s) => ({ nodes: [...s.nodes, node], isDirty: true })),
  removeNode: (id) => set((s) => ({
    nodes: s.nodes.filter((n) => n.id !== id),
    edges: s.edges.filter((e) => e.source !== id && e.target !== id),
    isDirty: true,
  })),
  updateNodeData: (id, data) => set((s) => ({
    nodes: s.nodes.map((n) => n.id === id ? { ...n, data: { ...n.data, ...data } } : n),
    isDirty: true,
  })),
  selectNode: (id) => set({ selectedNodeId: id }),
  markClean: () => set({ isDirty: false }),
  setWorkflowName: (name) => set({ workflowName: name, isDirty: true }),
  loadDefinition: (def) => set({ nodes: def.nodes, edges: def.edges, isDirty: false }),
}))
