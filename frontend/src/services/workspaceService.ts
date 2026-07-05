import api from './api'
import type { WorkspaceData } from '@/types/workflow.types'

export const workspaceService = {
  list: async (): Promise<WorkspaceData[]> =>
    (await api.get<WorkspaceData[]>('/v1/workspaces')).data,
  create: async (data: { name: string; slug: string; description?: string }): Promise<WorkspaceData> =>
    (await api.post<WorkspaceData>('/v1/workspaces', data)).data,
}
