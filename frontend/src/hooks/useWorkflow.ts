import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { workflowService } from '@/services/workflowService'

export function useWorkflows(workspaceId: string) {
  return useQuery({
    queryKey: ['workflows', workspaceId],
    queryFn: () => workflowService.list(workspaceId),
    enabled: !!workspaceId,
  })
}

export function useWorkflow(id: string) {
  return useQuery({
    queryKey: ['workflow', id],
    queryFn: () => workflowService.get(id),
    enabled: !!id && id !== 'new',
  })
}

export function useCreateWorkflow() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: workflowService.create,
    onSuccess: () => qc.invalidateQueries({ queryKey: ['workflows'] }),
  })
}

export function useUpdateWorkflow(id: string) {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: Parameters<typeof workflowService.update>[1]) =>
      workflowService.update(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['workflow', id] }),
  })
}

export function useExecuteWorkflow() {
  return useMutation({ mutationFn: workflowService.execute })
}
