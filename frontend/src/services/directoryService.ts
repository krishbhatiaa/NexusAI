import api from './api'

export interface DirectoryNode {
  id: string
  name: string
  parentId: string | null
  workspaceId: string
  sortOrder: number
  createdAt: string
  children: DirectoryNode[]
}

export const directoryService = {
  getTree: async (workspaceId: string): Promise<DirectoryNode[]> =>
    (await api.get<DirectoryNode[]>(`/v1/directories/tree/${workspaceId}`)).data,

  create: async (data: { name: string; workspaceId: string; parentId?: string | null }): Promise<DirectoryNode> =>
    (await api.post<DirectoryNode>('/v1/directories', data)).data,

  delete: async (id: string): Promise<void> =>
    api.delete(`/v1/directories/${id}`),

  rename: async (id: string, name: string): Promise<DirectoryNode> =>
    (await api.patch<DirectoryNode>(`/v1/directories/${id}/rename`, { name })).data,
}
