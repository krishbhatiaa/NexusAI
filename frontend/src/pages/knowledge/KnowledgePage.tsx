import { AppLayout } from '@/components/layout/AppLayout'
import { useQuery } from '@tanstack/react-query'
import { workspaceService } from '@/services/workspaceService'
import { Database, Upload, FileText, Search } from 'lucide-react'

export function KnowledgePage() {
  const { data: workspaces = [] } = useQuery({
    queryKey: ['workspaces'],
    queryFn: workspaceService.list,
  })

  return (
    <AppLayout>
      <div className="p-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold text-white">Knowledge Bases</h1>
            <p className="text-gray-400 mt-1">Upload documents and connect data sources for RAG</p>
          </div>
          <button className="btn-primary text-sm !px-4 !py-2.5">
            <Upload size={14} /> Upload Document
          </button>
        </div>

        {workspaces.length === 0 ? (
          <div className="card p-12 text-center">
            <Database size={40} className="text-gray-600 mx-auto mb-4" />
            <h2 className="text-lg font-semibold text-white mb-2">No knowledge bases yet</h2>
            <p className="text-gray-400 text-sm mb-6">Create a workspace first to start building your knowledge base.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { name: 'Product Documentation', files: 12, status: 'Indexed', size: '24 MB' },
              { name: 'API Reference', files: 8, status: 'Indexing', size: '6 MB' },
              { name: 'Research Papers', files: 4, status: 'Indexed', size: '18 MB' },
            ].map((kb) => (
              <div key={kb.name} className="card-hover p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                    <FileText size={18} className="text-brand-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm">{kb.name}</h3>
                    <p className={`text-xs ${kb.status === 'Indexed' ? 'text-green-400' : 'text-yellow-400'}`}>{kb.status}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{kb.files} files</span>
                  <span>{kb.size}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  )
}
