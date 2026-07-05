import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Link, useNavigate } from 'react-router-dom'
import { useLogin } from '@/hooks/useAuth'
import { ArrowRight } from 'lucide-react'

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})
type FormData = z.infer<typeof schema>

export function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({ resolver: zodResolver(schema) })
  const login = useLogin()
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-950/30 via-surface-950 to-surface-950" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-brand-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px]" />

      <div className="relative w-full max-w-md mx-4">
        <div className="card p-8">
          <div className="flex items-center gap-3 mb-8">
            <button onClick={() => navigate('/')} className="w-10 h-10 bg-gradient-to-br from-brand-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0">
              N
            </button>
            <div>
              <h1 className="text-xl font-bold text-white">Welcome back</h1>
              <p className="text-gray-400 text-sm">Sign in to NexusAI</p>
            </div>
          </div>

          <form onSubmit={handleSubmit((d) => login.mutate(d))} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">Email</label>
              <input {...register('email')} type="email" placeholder="you@company.com"
                className="input" />
              {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5 font-medium">Password</label>
              <input {...register('password')} type="password" placeholder="Enter your password"
                className="input" />
              {errors.password && <p className="text-red-400 text-xs mt-1.5">{errors.password.message}</p>}
            </div>
            {login.error && <p className="text-red-400 text-sm bg-red-400/10 border border-red-400/20 rounded-xl px-4 py-2.5">Invalid email or password</p>}
            <button type="submit" disabled={login.isPending}
              className="btn-primary w-full !py-3 group">
              {login.isPending ? 'Signing in...' : 'Sign in'}
              {!login.isPending && <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />}
            </button>
          </form>
          <p className="mt-6 text-center text-gray-400 text-sm">
            No account? <Link to="/register" className="text-brand-400 hover:text-brand-300 font-medium transition-colors">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
