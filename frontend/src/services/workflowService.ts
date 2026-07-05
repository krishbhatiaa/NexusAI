import api from './api'
import type { Workflow, WorkflowExecution } from '@/types/workflow.types'

export const workflowService = {
  list: async (workspaceId: string, directoryId?: string | null): Promise<Workflow[]> => {
    const params: Record<string, string> = { workspaceId }
    if (directoryId) params.directoryId = directoryId
    return (await api.get<Workflow[]>('/v1/workflows', { params })).data
  },
  get: async (id: string): Promise<Workflow> =>
    (await api.get<Workflow>(`/v1/workflows/${id}`)).data,
  create: async (data: { name: string; workspaceId: string; description?: string }): Promise<Workflow> =>
    (await api.post<Workflow>('/v1/workflows', data)).data,
  update: async (id: string, data: Partial<Workflow> & { definition?: object }): Promise<Workflow> =>
    (await api.put<Workflow>(`/v1/workflows/${id}`, data)).data,
  delete: async (id: string): Promise<void> =>
    api.delete(`/v1/workflows/${id}`),
  execute: async (id: string): Promise<WorkflowExecution> =>
    (await api.post<WorkflowExecution>(`/v1/workflows/${id}/execute`)).data,
  getExecutions: async (id: string): Promise<{ content: WorkflowExecution[] }> =>
    (await api.get(`/v1/workflows/${id}/executions`)).data,
}
