import type { NodeType, NodeCategory } from './workflow.types'

export interface NodeCatalogItem {
  type: NodeType
  category: NodeCategory
  label: string
  description: string
  icon: string
  color: string
  bgColor: string
  borderColor: string
  defaultConfig: Record<string, string | number | boolean>
  inputs: { id: string; label: string; type: string }[]
  outputs: { id: string; label: string; type: string }[]
}

export const NODE_CATALOG: NodeCatalogItem[] = [
  // LLM NODES
  { type: 'OPENAI', category: 'LLM', label: 'OpenAI GPT', description: 'Call GPT-4, GPT-3.5 and other OpenAI models',
    icon: '🤖', color: '#10b981', bgColor: '#022c22', borderColor: '#10b981',
    defaultConfig: { model: 'gpt-4o', temperature: 0.7, maxTokens: 1000 },
    inputs: [{ id: 'prompt', label: 'Prompt', type: 'string' }],
    outputs: [{ id: 'response', label: 'Response', type: 'string' }] },
  { type: 'CLAUDE', category: 'LLM', label: 'Claude', description: 'Call Anthropic Claude models',
    icon: '🧠', color: '#c084fc', bgColor: '#1a0533', borderColor: '#c084fc',
    defaultConfig: { model: 'claude-3-5-sonnet-20241022', temperature: 0.7, maxTokens: 1000 },
    inputs: [{ id: 'prompt', label: 'Prompt', type: 'string' }],
    outputs: [{ id: 'response', label: 'Response', type: 'string' }] },
  { type: 'GEMINI', category: 'LLM', label: 'Gemini', description: 'Call Google Gemini models',
    icon: '✨', color: '#60a5fa', bgColor: '#0c1a33', borderColor: '#60a5fa',
    defaultConfig: { model: 'gemini-1.5-pro', temperature: 0.7 },
    inputs: [{ id: 'prompt', label: 'Prompt', type: 'string' }],
    outputs: [{ id: 'response', label: 'Response', type: 'string' }] },
  { type: 'EMBEDDINGS', category: 'LLM', label: 'Embeddings', description: 'Generate vector embeddings',
    icon: '📐', color: '#f59e0b', bgColor: '#1c1000', borderColor: '#f59e0b',
    defaultConfig: { model: 'text-embedding-3-small' },
    inputs: [{ id: 'text', label: 'Text', type: 'string' }],
    outputs: [{ id: 'vector', label: 'Vector', type: 'array' }] },
  // LOGIC NODES
  { type: 'IF', category: 'LOGIC', label: 'If / Else', description: 'Conditional branching logic',
    icon: '⚡', color: '#0ea5e9', bgColor: '#021728', borderColor: '#0ea5e9',
    defaultConfig: { condition: '' },
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'true', label: 'True', type: 'any' }, { id: 'false', label: 'False', type: 'any' }] },
  { type: 'LOOP', category: 'LOGIC', label: 'Loop', description: 'Iterate over a list of items',
    icon: '🔄', color: '#0ea5e9', bgColor: '#021728', borderColor: '#0ea5e9',
    defaultConfig: { maxIterations: 100 },
    inputs: [{ id: 'items', label: 'Items', type: 'array' }],
    outputs: [{ id: 'item', label: 'Item', type: 'any' }, { id: 'done', label: 'Done', type: 'any' }] },
  { type: 'DELAY', category: 'LOGIC', label: 'Delay', description: 'Wait for a specified time',
    icon: '⏱', color: '#0ea5e9', bgColor: '#021728', borderColor: '#0ea5e9',
    defaultConfig: { delayMs: 1000 },
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [{ id: 'output', label: 'Output', type: 'any' }] },
  // DATA NODES
  { type: 'REST_API', category: 'DATA', label: 'REST API', description: 'Make HTTP requests to any API',
    icon: '🌐', color: '#22d3ee', bgColor: '#031a1e', borderColor: '#22d3ee',
    defaultConfig: { method: 'GET', url: '', headers: '{}' },
    inputs: [{ id: 'body', label: 'Body', type: 'object' }],
    outputs: [{ id: 'response', label: 'Response', type: 'object' }] },
  { type: 'JSON_TRANSFORM', category: 'DATA', label: 'JSON Transform', description: 'Transform and map JSON data',
    icon: '🔧', color: '#22d3ee', bgColor: '#031a1e', borderColor: '#22d3ee',
    defaultConfig: { mapping: '{}' },
    inputs: [{ id: 'input', label: 'Input', type: 'object' }],
    outputs: [{ id: 'output', label: 'Output', type: 'object' }] },
  // WORKFLOW NODES
  { type: 'START', category: 'WORKFLOW', label: 'Start', description: 'Workflow entry point',
    icon: '▶', color: '#4ade80', bgColor: '#032010', borderColor: '#4ade80',
    defaultConfig: {},
    inputs: [],
    outputs: [{ id: 'output', label: 'Output', type: 'any' }] },
  { type: 'END', category: 'WORKFLOW', label: 'End', description: 'Workflow exit point',
    icon: '⏹', color: '#f87171', bgColor: '#200303', borderColor: '#f87171',
    defaultConfig: {},
    inputs: [{ id: 'input', label: 'Input', type: 'any' }],
    outputs: [] },
  { type: 'WEBHOOK_TRIGGER', category: 'WORKFLOW', label: 'Webhook Trigger', description: 'Trigger workflow via HTTP webhook',
    icon: '🪝', color: '#fb923c', bgColor: '#1c0800', borderColor: '#fb923c',
    defaultConfig: { path: '/webhook' },
    inputs: [],
    outputs: [{ id: 'payload', label: 'Payload', type: 'object' }] },
  // OUTPUT NODES
  { type: 'CHAT_OUTPUT', category: 'OUTPUT', label: 'Chat Response', description: 'Return response to chat interface',
    icon: '💬', color: '#e879f9', bgColor: '#1a0520', borderColor: '#e879f9',
    defaultConfig: {},
    inputs: [{ id: 'message', label: 'Message', type: 'string' }],
    outputs: [] },
  { type: 'EMAIL', category: 'OUTPUT', label: 'Send Email', description: 'Send an email notification',
    icon: '📧', color: '#e879f9', bgColor: '#1a0520', borderColor: '#e879f9',
    defaultConfig: { to: '', subject: '' },
    inputs: [{ id: 'body', label: 'Body', type: 'string' }],
    outputs: [] },
  { type: 'API_RESPONSE', category: 'OUTPUT', label: 'API Response', description: 'Return JSON response to API caller',
    icon: '📤', color: '#e879f9', bgColor: '#1a0520', borderColor: '#e879f9',
    defaultConfig: { statusCode: 200 },
    inputs: [{ id: 'data', label: 'Data', type: 'any' }],
    outputs: [] },
]
