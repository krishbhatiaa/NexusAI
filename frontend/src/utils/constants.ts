export const APP_NAME = 'NexusAI'
export const API_ROUTES = {
  AUTH: { LOGIN: '/v1/auth/login', REGISTER: '/v1/auth/register' },
  WORKFLOWS: {
    LIST: '/v1/workflows',
    GET: (id: string) => `/v1/workflows/${id}`,
    EXECUTE: (id: string) => `/v1/workflows/${id}/execute`,
  },
  WORKSPACES: { LIST: '/v1/workspaces' },
} as const

export const NODE_CATEGORY_COLORS: Record<string, string> = {
  LLM: '#10b981', LOGIC: '#0ea5e9', DATA: '#22d3ee', WORKFLOW: '#4ade80', OUTPUT: '#e879f9',
}
