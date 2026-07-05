import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { workflowService } from '@/services/workflowService'
import { AppLayout } from '@/components/layout/AppLayout'
import { ArrowLeft, CheckCircle, XCircle, Clock, Loader2, Terminal } from 'lucide-react'

const StatusIcon = ({ status }: { status: string }) => {
  if (status === 'SUCCESS') return <CheckCircle size={14} className="text-emerald-400" />
  if (status === 'FAILED') return <XCircle size={14} className="text-red-400" />
  if (status === 'RUNNING') return <Loader2 size={14} className="text-blue-400 animate-spin" />
  return <Clock size={14} className="text-yellow-400" />
}

export function ExecutionsPage() {
  const { workflowId } = useParams<{ workflowId: string }>()
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['executions', workflowId],
    queryFn: () => workflowService.getExecutions(workflowId!),
    refetchInterval: 3000,
  })

  const executions = data?.content ?? []

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-4xl mx-auto">
        <button onClick={() => navigate(-1)} className="btn-ghost text-sm !pl-0 mb-6">
          <ArrowLeft size={16} /> Back
        </button>
        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-6">Execution History</h1>

        {isLoading ? (
          <div className="flex justify-center py-16"><Loader2 className="animate-spin text-brand-500" size={24} /></div>
        ) : executions.length === 0 ? (
          <div className="card p-12 text-center">
            <Terminal size={36} className="text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 text-sm">No executions yet. Run your workflow first.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {executions.map((exec) => (
              <div key={exec.id} className="card overflow-hidden">
                <div className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-3">
                    <StatusIcon status={exec.status} />
                    <div>
                      <p className="text-white text-sm font-medium">{exec.status}</p>
                      <p className="text-gray-500 text-xs">{new Date(exec.startedAt).toLocaleString()}</p>
                    </div>
                  </div>
                  {exec.completedAt && (
                    <span className="text-xs text-gray-500 bg-white/[0.04] px-2.5 py-1 rounded-full">
                      {((new Date(exec.completedAt).getTime() - new Date(exec.startedAt).getTime()) / 1000).toFixed(1)}s
                    </span>
                  )}
                </div>
                {exec.logs && exec.logs.length > 0 && (
                  <div className="border-t border-white/[0.06] px-6 py-3 bg-surface-900/50">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Terminal size={10} /> Execution Log
                    </p>
                    {exec.logs.map((log, i) => (
                      <div key={i} className="text-xs font-mono text-gray-400 py-0.5">
                        <span className="text-gray-600">[{log.nodeType}]</span> {log.message}
                      </div>
                    ))}
                  </div>
                )}
                {exec.errorMessage && (
                  <div className="border-t border-red-500/20 px-6 py-3 bg-red-500/5">
                    <p className="text-xs text-red-400">{exec.errorMessage}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
