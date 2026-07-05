import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Play, Clock, CheckCircle, XCircle, Workflow, Folder, ArrowRight, BarChart3 } from 'lucide-react'
import { AppLayout } from '@/components/layout/AppLayout'
import { useAuthStore } from '@/stores/authStore'
import { workflowService } from '@/services/workflowService'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { workspaceService } from '@/services/workspaceService'

export function DashboardPage() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const qc = useQueryClient()

  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces'],
    queryFn: workspaceService.list,
  })

  const activeWorkspace = workspaces[0]

  const { data: workflows = [] } = useQuery({
    queryKey: ['workflows', activeWorkspace?.id],
    queryFn: () => workflowService.list(activeWorkspace?.id),
    enabled: !!activeWorkspace?.id,
  })

  const createWorkflow = useMutation({
    mutationFn: () => workflowService.create({ name: 'New Workflow', workspaceId: activeWorkspace?.id }),
    onSuccess: (wf) => { qc.invalidateQueries({ queryKey: ['workflows'] }); navigate(`/builder/${wf.id}`) },
  })

  const stats = [
    { label: 'Workflows', value: workflows.length, icon: Workflow, color: 'from-brand-500/20 to-purple-500/20', textColor: 'text-brand-400' },
    { label: 'Executions', value: '—', icon: BarChart3, color: 'from-cyan-500/20 to-blue-500/20', textColor: 'text-cyan-400' },
    { label: 'Status', value: 'Operational', icon: CheckCircle, color: 'from-emerald-500/20 to-teal-500/20', textColor: 'text-emerald-400' },
  ]

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl lg:text-3xl font-bold text-white">
              Good {new Date().getHours() < 12 ? 'morning' : 'afternoon'}, {user?.name?.split(' ')[0] || 'there'}
            </h1>
            <p className="text-gray-400 mt-1">Build and deploy AI workflows visually</p>
          </div>
          <div className="flex items-center gap-3">
            {!activeWorkspace && (
              <button onClick={() => navigate('/workspace/new')} className="btn-primary text-sm !px-4 !py-2.5">
                <Plus size={14} /> Create Workspace
              </button>
            )}
            {activeWorkspace && (
              <button onClick={() => createWorkflow.mutate()} disabled={createWorkflow.isPending}
                className="btn-primary text-sm !px-4 !py-2.5">
                <Plus size={14} /> New Workflow
              </button>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="card-hover p-5 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-50`} />
                <div className="relative flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center`}>
                    <Icon size={18} className={stat.textColor} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">{stat.label}</p>
                    <p className={`text-xl font-bold ${stat.textColor}`}>{stat.value}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Workspace required */}
        {workspaces.length === 0 && (
          <div className="card p-12 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500/10 to-purple-500/10 border border-brand-500/20 flex items-center justify-center mx-auto mb-5">
              <Folder size={28} className="text-brand-400" />
            </div>
            <h2 className="text-xl font-display font-semibold text-white mb-2">Create your first workspace</h2>
            <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
              Workspaces organise your workflows, knowledge bases, and API keys. Get started in seconds.
            </p>
            <button onClick={() => navigate('/workspace/new')} className="btn-primary">
              Create Workspace <ArrowRight size={14} />
            </button>
          </div>
        )}

        {/* Workflows */}
        {activeWorkspace && (
          <div className="card overflow-hidden">
            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
              <h2 className="font-display font-semibold text-white">Workflows</h2>
              <span className="text-xs text-gray-500 bg-white/[0.04] px-2.5 py-1 rounded-full">{workflows.length} total</span>
            </div>
            {workflows.length === 0 ? (
              <div className="p-12 text-center">
                <Workflow size={36} className="text-gray-600 mx-auto mb-4" />
                <p className="text-gray-500 text-sm mb-4">No workflows yet</p>
                <button onClick={() => createWorkflow.mutate()} disabled={!activeWorkspace}
                  className="btn-primary text-sm !px-4 !py-2.5">
                  Create your first workflow
                </button>
              </div>
            ) : (
              <div className="divide-y divide-white/[0.06]">
                {workflows.map((wf) => (
                  <div key={wf.id} className="px-6 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500/10 to-purple-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0">
                        <Workflow size={16} className="text-brand-400" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium truncate">{wf.name}</p>
                        <p className="text-gray-500 text-xs">v{wf.version} · {wf.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => navigate(`/builder/${wf.id}`)}
                        className="btn-ghost text-xs !px-3 !py-1.5 border border-white/[0.06]">
                        Edit
                      </button>
                      <button onClick={() => workflowService.execute(wf.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-xl transition-all duration-200">
                        <Play size={10} /> Run
                      </button>
                      <button onClick={() => navigate(`/executions/${wf.id}`)}
                        className="btn-ghost text-xs !px-2 !py-1.5" title="View executions">
                        <Clock size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
