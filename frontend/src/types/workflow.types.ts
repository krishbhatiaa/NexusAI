export type NodeCategory = 'LLM' | 'LOGIC' | 'DATA' | 'WORKFLOW' | 'OUTPUT'
export type NodeType =
  | 'OPENAI' | 'GEMINI' | 'CLAUDE' | 'OLLAMA' | 'VISION' | 'IMAGE_GEN' | 'EMBEDDINGS'
  | 'IF' | 'SWITCH' | 'LOOP' | 'PARALLEL' | 'MERGE' | 'DELAY' | 'RETRY'
  | 'POSTGRES' | 'REDIS' | 'REST_API' | 'WEBHOOK' | 'S3' | 'JSON_TRANSFORM'
  | 'START' | 'END' | 'SCHEDULE' | 'WEBHOOK_TRIGGER'
  | 'CHAT_OUTPUT' | 'EMAIL' | 'SLACK' | 'API_RESPONSE'

export interface NodeConfig { [key: string]: string | number | boolean | null }

export interface WorkflowNodeData {
  label: string; type: NodeType; category: NodeCategory
  config: NodeConfig; inputs?: string[]; outputs?: string[]
}

export type WorkflowStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED'
export type ExecutionStatus = 'PENDING' | 'RUNNING' | 'SUCCESS' | 'FAILED' | 'CANCELLED'

export interface Workflow {
  id: string; name: string; description?: string; status: WorkflowStatus
  definition: { nodes: any[]; edges: any[] }
  workspaceId: string; directoryId?: string | null; version: number
  createdAt: string; updatedAt: string
}

export interface ExecutionLog {
  nodeId: string; nodeType: string; status: string; message: string; timestamp: string
}
export interface WorkflowExecution {
  id: string; workflowId: string; status: ExecutionStatus
  startedAt: string; completedAt?: string
  errorMessage?: string; logs: ExecutionLog[]
  output?: Record<string, unknown>
}

export interface WorkspaceData {
  id: string; name: string; description?: string; slug: string
  ownerId: string; createdAt: string
}
