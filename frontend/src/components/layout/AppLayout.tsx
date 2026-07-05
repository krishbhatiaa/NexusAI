import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { workspaceService } from '@/services/workspaceService'
import { directoryService, type DirectoryNode } from '@/services/directoryService'
import {
  LogOut, LayoutDashboard, Boxes, Workflow, BarChart3,
  ChevronRight, Plus, FolderPlus, MoreHorizontal, Trash2, Pencil,
  Database, ChevronDown, Folder, FolderOpen, File
} from 'lucide-react'

const NAV_ITEMS = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Boxes, label: 'Workspaces', path: '/workspace/new' },
  { icon: Database, label: 'Knowledge', path: '/knowledge' },
]

function DirectoryTreeItem({ node, workspaceId, depth = 0, onSelect }: {
  node: DirectoryNode
  workspaceId: string
  depth: number
  onSelect: (dirId: string | null) => void
}) {
  const [expanded, setExpanded] = useState(true)
  const hasChildren = node.children && node.children.length > 0

  return (
    <div>
      <button
        onClick={() => { setExpanded(!expanded); onSelect(node.id) }}
        className="w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/[0.04] transition-all group"
        style={{ paddingLeft: `${12 + depth * 16}px` }}
      >
        {hasChildren ? (
          <ChevronRight size={12} className={`transition-transform ${expanded ? 'rotate-90' : ''}`} />
        ) : (
          <span className="w-3" />
        )}
        {expanded ? <FolderOpen size={14} className="text-brand-400 flex-shrink-0" /> : <Folder size={14} className="text-gray-500 flex-shrink-0" />}
        <span className="truncate">{node.name}</span>
      </button>
      {hasChildren && expanded && (
        <div>
          {node.children.map((child) => (
            <DirectoryTreeItem key={child.id} node={child} workspaceId={workspaceId} depth={depth + 1} onSelect={onSelect} />
          ))}
        </div>
      )}
    </div>
  )
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  const qc = useQueryClient()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [selectedDirId, setSelectedDirId] = useState<string | null>(null)
  const [dirExpanded, setDirExpanded] = useState(true)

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
    mutationFn: () => directoryService.create({
      name: 'New Folder',
      workspaceId: activeWorkspace!.id,
    }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['directories'] }),
  })

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="flex h-screen bg-surface-950">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-60' : 'w-16'} bg-surface-900 border-r border-white/[0.06] flex flex-col transition-all duration-300 flex-shrink-0`}>
        {/* Logo */}
        <div className={`h-14 flex items-center gap-3 px-4 border-b border-white/[0.06] ${!sidebarOpen && 'justify-center px-0'}`}>
          <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-sm">N</span>
          </div>
          {sidebarOpen && <span className="font-display font-semibold text-white">NexusAI</span>}
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/')
            return (
              <Link key={item.path} to={item.path}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                } ${!sidebarOpen && 'justify-center px-0'}`}
                title={!sidebarOpen ? item.label : undefined}
              >
                <Icon size={18} className="flex-shrink-0" />
                {sidebarOpen && <span>{item.label}</span>}
              </Link>
            )
          })}

          {/* Directory Tree */}
          {sidebarOpen && activeWorkspace && (
            <div className="pt-4 mt-4 border-t border-white/[0.06]">
              <div className="flex items-center justify-between px-3 mb-2">
                <button onClick={() => setDirExpanded(!dirExpanded)} className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500 hover:text-gray-300 transition-colors">
                  <ChevronDown size={12} className={`transition-transform ${!dirExpanded && '-rotate-90'}`} />
                  Folders
                </button>
                <button onClick={() => createDir.mutate()} className="text-gray-500 hover:text-white transition-colors p-0.5">
                  <FolderPlus size={14} />
                </button>
              </div>
              {dirExpanded && (
                <div className="space-y-0.5">
                  <button onClick={() => setSelectedDirId(null)}
                    className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm transition-all ${
                      selectedDirId === null ? 'text-white bg-white/[0.04]' : 'text-gray-400 hover:text-white hover:bg-white/[0.04]'
                    }`}>
                    <Workflow size={14} className="flex-shrink-0" />
                    All Workflows
                  </button>
                  {directories.map((dir) => (
                    <DirectoryTreeItem
                      key={dir.id}
                      node={dir}
                      workspaceId={activeWorkspace.id}
                      depth={0}
                      onSelect={setSelectedDirId}
                    />
                  ))}
                  {directories.length === 0 && (
                    <p className="px-3 text-xs text-gray-600">No folders yet</p>
                  )}
                </div>
              )}
            </div>
          )}
        </nav>

        {/* User area */}
        <div className={`p-3 border-t border-white/[0.06] ${!sidebarOpen && 'flex justify-center'}`}>
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.04] transition-colors">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-brand-500/30 to-purple-500/30 flex items-center justify-center text-xs font-semibold text-white flex-shrink-0">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">{user?.name?.split(' ')[0] || 'User'}</p>
                <p className="text-xs text-gray-500 truncate">{user?.email || ''}</p>
              </div>
              <button onClick={handleLogout} className="text-gray-500 hover:text-white transition-colors p-1">
                <LogOut size={14} />
              </button>
            </div>
          ) : (
            <button onClick={handleLogout} className="text-gray-500 hover:text-white transition-colors p-2">
              <LogOut size={16} />
            </button>
          )}
        </div>

        {/* Collapse toggle */}
        <button onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute bottom-20 -right-3 w-6 h-6 rounded-full bg-surface-900 border border-white/[0.06] flex items-center justify-center text-gray-500 hover:text-white transition-colors shadow-lg">
          <ChevronRight size={12} className={`transition-transform ${sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto">{children}</main>
    </div>
  )
}
