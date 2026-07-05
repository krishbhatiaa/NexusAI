import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useRegister } from '@/hooks/useAuth'
import { ArrowRight } from 'lucide-react'

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})
type FormData = z.infer<typeof schema>

export function RegisterPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const registerUser = useRegister()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/30 via-surface-950 to-surface-950" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 -left-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

      <div className="relative w-full max-w-md mx-4">
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-8">
            <button onClick={() => navigate('/')} className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
              N
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">Create account</h1>
              <p className="text-gray-400 text-sm">Get started with NexusAI</p>
            </div>
          </div>

          <form onSubmit={handleSubmit((d) => registerUser.mutate(d))} className="space-y-4">
            {(['name', 'email', 'password'] as const).map((field) => (
              <div key={field}>
                <label className="block text-sm text-gray-300 mb-1.5 font-medium capitalize">{field}</label>
                <input {...register(field)}
                  type={field === 'password' ? 'password' : field === 'email' ? 'email' : 'text'}
                  placeholder={field === 'name' ? 'Your name' : field === 'email' ? 'you@company.com' : 'Create a password'}
                  className="input" />
                {errors[field] && <p className="text-red-400 text-xs mt-1.5">{errors[field]?.message}</p>}
              </div>
            ))}
            <button type="submit" disabled={registerUser.isPending}
              className="btn-primary w-full !py-3 group">
              {registerUser.isPending ? 'Creating account...' : 'Create account'}
              {!registerUser.isPending && <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-400 text-sm">
            Already have an account? <Link to="/login" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
