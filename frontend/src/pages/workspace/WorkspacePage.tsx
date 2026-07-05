import { useState } from 'react'
import { AppLayout } from '@/components/layout/AppLayout'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { workspaceService } from '@/services/workspaceService'
import { directoryService } from '@/services/directoryService'
import { useNavigate } from 'react-router-dom'
import { Folder, FolderPlus, Plus, Trash2, MoreHorizontal, Workflow, ChevronRight } from 'lucide-react'

export function WorkspacePage() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const [expandedDir, setExpandedDir] = useState<string | null>(null)
  const [creatingFor, setCreatingFor] = useState<string | null>(null)

  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces'],
    queryFn: workspaceService.list,
  })

  const activeWorkspace = workspaces[0]

  const { data: directories = [] } = useQuery({
    queryKey: ['directories', activeWorkspace?.id],
    queryFn: () => directoryService.getTree(activeWorkspace!.id),
    enabled: !!activeWorkspace?.id,
  })

  const createDir = useMutation({
    mutationFn: (parentId?: string | null) => directoryService.create({
      name: 'New Folder',
      workspaceId: activeWorkspace!.id,
      parentId,
    }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['directories'] }),
  })

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">Workspaces</h1>
            <p className="text-gray-400 mt-1">Manage your workspaces and organise workflows</p>
          </div>
          <button onClick={() => navigate('/workspace/new')} className="btn-primary text-sm !px-4 !py-2.5">
            <Plus size={14} /> New Workspace
          </button>
        </div>

        {workspaces.length === 0 ? (
          <div className="card p-12 text-center">
            <Folder size={40} className="text-gray-600 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">No workspaces yet</h2>
            <p className="text-gray-400 text-sm">Create your first workspace to get started.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {workspaces.map((ws) => (
              <div key={ws.id} className="card-hover p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/10 to-purple-500/10 border border-brand-500/20 flex items-center justify-center">
                      <Folder size={18} className="text-brand-400" />
                    </div>
                    <div>
                      <h2 className="text-white font-semibold">{ws.name}</h2>
                      <p className="text-gray-500 text-xs">{ws.slug}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => navigate(`/dashboard`)}
                      className="btn-ghost text-xs !px-3 !py-1.5">
                      Open
                    </button>
                  </div>
                </div>
                {ws.description && <p className="text-gray-400 text-sm mb-4">{ws.description}</p>}

                {/* Directory tree within workspace */}
                <div className="border-t border-white/[0.06] pt-4 mt-2">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">Folders</span>
                    <button onClick={() => createDir.mutate(null)} className="text-gray-500 hover:text-white transition-colors">
                      <FolderPlus size={14} />
                    </button>
                  </div>
                  {directories.length === 0 ? (
                    <p className="text-sm text-gray-600">No folders. Create one to organise your workflows.</p>
                  ) : (
                    <div className="space-y-1">
                      {directories.map((dir) => (
                        <div key={dir.id}>
                          <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-white/[0.04] transition-colors group">
                            <Folder size={14} className="text-brand-400 flex-shrink-0" />
                            <span className="text-sm text-gray-300">{dir.name}</span>
                            <span className="text-xs text-gray-600 ml-auto opacity-0 group-hover:opacity-100 transition-opacity">
                              {dir.children?.length || 0} subfolders
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
