import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useNavigate } from 'react-router-dom'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { workspaceService } from '@/services/workspaceService'
import { AppLayout } from '@/components/layout/AppLayout'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  slug: z.string().min(2).max(100).regex(/^[a-z0-9-]+$/, 'Only lowercase letters, numbers, and hyphens'),
  description: z.string().max(500).optional(),
})
type FormData = z.infer<typeof schema>

export function CreateWorkspacePage() {
  const navigate = useNavigate()
  const qc = useQueryClient()
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })

  const createWorkspace = useMutation({
    mutationFn: (data: FormData) => workspaceService.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['workspaces'] })
      navigate('/dashboard')
    },
  })

  return (
    <AppLayout>
      <div className="p-6 lg:p-8 max-w-2xl mx-auto">
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">N</div>
            <div>
              <h1 className="text-xl font-bold text-white">Create Workspace</h1>
              <p className="text-gray-400 text-sm">Organise your workflows and knowledge bases</p>
            </div>
          </div>
          <form onSubmit={handleSubmit((d) => createWorkspace.mutate(d))} className="space-y-5">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">Name</label>
              <input {...register('name')} placeholder="My Workspace" className="input" />
              {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">Slug</label>
              <input {...register('slug')} placeholder="my-workspace" className="input" />
              {errors.slug && <p className="text-red-400 text-xs mt-1.5">{errors.slug.message}</p>}
              <p className="text-gray-500 text-xs mt-1.5">URL-friendly identifier (e.g. my-workspace)</p>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">Description (optional)</label>
              <textarea {...register('description')} rows={3} placeholder="What is this workspace for?"
                className="input resize-none" />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="button" onClick={() => navigate(-1)}
                className="btn-secondary text-sm !px-5 !py-2.5">
                Cancel
              </button>
              <button type="submit" disabled={createWorkspace.isPending}
                className="btn-primary text-sm !px-5 !py-2.5">
                {createWorkspace.isPending ? 'Creating...' : 'Create Workspace'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AppLayout>
  )
}
