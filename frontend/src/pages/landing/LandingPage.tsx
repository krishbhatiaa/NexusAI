import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, ChevronDown, Check, BarChart3, Workflow, Database, Shield, Layers, Globe, Cpu, Github, Twitter, Linkedin, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

const FEATURES = [
  { icon: Workflow, title: 'Visual AI Builder', description: 'Drag-and-drop interface to build complex AI workflows without writing code. Connect LLMs, logic, and data sources visually.',
    gradient: 'from-brand-500/20 via-purple-500/20 to-transparent' },
  { icon: Cpu, title: 'Multi-Model Support', description: 'Access GPT-4, Claude, Gemini, and open-source models through a unified interface. Switch providers with one click.',
    gradient: 'from-purple-500/20 via-pink-500/20 to-transparent' },
  { icon: Database, title: 'Knowledge Bases', description: 'Upload documents, connect data sources, and build RAG pipelines. Your AI works with your proprietary knowledge.',
    gradient: 'from-cyan-500/20 via-blue-500/20 to-transparent' },
  { icon: BarChart3, title: 'Analytics & Monitoring', description: 'Track execution metrics, monitor costs, and debug workflows with detailed logs and performance insights.',
    gradient: 'from-emerald-500/20 via-teal-500/20 to-transparent' },
  { icon: Layers, title: 'Parallel Execution', description: 'Run multiple AI tasks concurrently. Design parallel branches, merge results, and optimize throughput automatically.',
    gradient: 'from-amber-500/20 via-orange-500/20 to-transparent' },
  { icon: Shield, title: 'Enterprise Security', description: 'RBAC, audit logs, encrypted secrets, and SOC 2 compliance. Your data and models stay secure and private.',
    gradient: 'from-rose-500/20 via-red-500/20 to-transparent' },
]

const PRICING = [
  { name: 'Starter', price: 'Free', description: 'For individual developers exploring AI workflows',
    features: ['5 workflows', '100 executions/month', '3 AI model providers', 'Basic analytics', 'Community support'],
    cta: 'Get Started', popular: false },
  { name: 'Pro', price: '$49', period: '/month', description: 'For professionals building production AI applications',
    features: ['Unlimited workflows', '10,000 executions/month', 'All AI model providers', 'Advanced analytics', 'Priority support', 'Custom integrations', 'Team collaboration'],
    cta: 'Start Free Trial', popular: true },
  { name: 'Enterprise', price: '$199', period: '/month', description: 'For organizations requiring scale and compliance',
    features: ['Everything in Pro', '100,000 executions/month', 'Dedicated infrastructure', 'SSO & SAML', 'Audit logs', 'SLA guarantee', 'Custom model deployment'],
    cta: 'Contact Sales', popular: false },
]

const TESTIMONIALS = [
  { quote: 'NexusAI reduced our AI development cycle by 70%. The visual builder is intuitive enough for our product team yet powerful enough for our ML engineers.',
    author: 'Sarah Chen', role: 'CTO, TechFlow', initials: 'SC' },
  { quote: 'We replaced a stack of six different AI tools with NexusAI. The unified platform approach saved us thousands in API costs alone.',
    author: 'Marcus Rivera', role: 'Head of AI, DataSync', initials: 'MR' },
  { quote: 'The execution engine is rock solid. We run 50,000+ AI workflows daily with 99.9% reliability. The monitoring and debugging tools are exceptional.',
    author: 'Emily Nakamura', role: 'Engineering Lead, CloudScale', initials: 'EN' },
]

const FAQ = [
  { question: 'What AI models does NexusAI support?', answer: 'NexusAI supports OpenAI (GPT-4, GPT-4o, GPT-3.5), Anthropic Claude, Google Gemini, and open-source models via Ollama. We continuously add new providers based on user demand.' },
  { question: 'Do I need coding experience to use the visual builder?', answer: 'No. The drag-and-drop interface is designed for both technical and non-technical users. Developers can extend workflows with custom code blocks when needed.' },
  { question: 'How does pricing work?', answer: 'Pricing is based on execution volume and features. The free tier includes 100 monthly executions. Paid plans start at $49/month with higher limits and advanced features.' },
  { question: 'Can I deploy NexusAI on my own infrastructure?', answer: 'Yes. Enterprise plans include on-premise deployment options via Docker or Kubernetes. We also offer a fully managed cloud version.' },
  { question: 'What kind of support is available?', answer: 'Free tier includes community support. Pro plans get email support within 4 hours. Enterprise plans include dedicated support with 1-hour SLA and a customer success manager.' },
]

const PARTNERS = [
  'OpenAI', 'Anthropic', 'Google AI', 'Meta', 'Microsoft', 'AWS'
]

export function LandingPage() {
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-surface-950">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'glass border-b border-white/[0.06]' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex items-center gap-10">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">N</span>
                </div>
                <span className="font-display font-semibold text-lg text-white">NexusAI</span>
              </div>
              <div className="hidden md:flex items-center gap-8">
                {NAV_ITEMS.map((item) => (
                  <a key={item.label} href={item.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div className="hidden md:flex items-center gap-3">
              <button onClick={() => navigate('/login')} className="btn-ghost text-sm">Sign in</button>
              <button onClick={() => navigate('/register')} className="btn-primary text-sm !px-5 !py-2.5">Get Started</button>
            </div>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-gray-400 hover:text-white p-2">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden glass border-t border-white/[0.06]">
            <div className="px-4 py-4 space-y-3">
              {NAV_ITEMS.map((item) => (
                <a key={item.label} href={item.href} onClick={() => setMobileOpen(false)}
                  className="block text-sm text-gray-400 hover:text-white py-2 transition-colors">
                  {item.label}
                </a>
              ))}
              <hr className="border-white/[0.06]" />
              <button onClick={() => navigate('/login')} className="w-full btn-ghost justify-center text-sm">Sign in</button>
              <button onClick={() => navigate('/register')} className="w-full btn-primary justify-center text-sm">Get Started</button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/40 via-surface-950 to-surface-950" />
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-1/3 right-1/3 w-[300px] h-[300px] bg-cyan-500/8 rounded-full blur-[80px] animate-float" style={{ animationDelay: '-1.5s' }} />
        <div className="absolute inset-0 opacity-[0.015]" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full text-sm text-gray-400 mb-8 animate-fade-in-down">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-soft" />
            Now in Public Beta
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6">
            <span className="text-white">Build AI</span>
            <br />
            <span className="text-gradient">Without Limits</span>
          </h1>
          <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
            Design, deploy, and monitor AI workflows visually. Drag-and-drop interface connecting
            the world's most powerful AI models with your data and applications.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <button onClick={() => navigate('/register')} className="btn-primary text-base !px-8 !py-3.5 !rounded-2xl shadow-2xl shadow-brand-500/20 group">
              Get Started Free
              <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
            </button>
            <a href="#features" className="btn-secondary text-base !px-8 !py-3.5 !rounded-2xl">
              Explore Features
            </a>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 border-y border-white/[0.04]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 mb-8">Trusted by engineering teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {PARTNERS.map((name) => (
              <span key={name} className="text-gray-600 font-display text-xl font-semibold tracking-tight hover:text-gray-400 transition-colors">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title text-white mb-4">Everything you need to ship AI</h2>
            <p className="section-subtitle">From prototyping to production — a unified platform for the entire AI development lifecycle.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {FEATURES.map((feature, i) => {
              const Icon = feature.icon
              return (
                <div key={i} className="group relative card-hover p-6 lg:p-8 overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={22} className="text-brand-400" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white mb-3">{feature.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* AI Builder Showcase */}
      <section className="py-24 lg:py-32 bg-surface-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-brand-400 mb-4 block">Visual Builder</span>
              <h2 className="section-title text-white mb-4">Design workflows visually</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Drag and drop AI models, logic gates, data sources, and outputs onto an infinite canvas.
                Connect them visually — no coding required.
              </p>
              <ul className="space-y-4">
                {['15+ node types for AI, logic, and data', 'Real-time validation and type checking', 'Version history and collaborative editing', 'One-click deploy to production'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Check size={18} className="text-brand-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-brand-500/10 via-purple-500/10 to-cyan-500/10 rounded-3xl blur-2xl" />
              <div className="relative card p-1 overflow-hidden">
                <div className="bg-surface-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500/80" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                      <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>
                    <span className="text-xs text-gray-500">workflow.mermaid</span>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'User Input', type: 'trigger', color: 'bg-emerald-500/20 border-emerald-500/30 text-emerald-300' },
                      { label: 'GPT-4 Processing', type: 'llm', color: 'bg-brand-500/20 border-brand-500/30 text-brand-300' },
                      { label: 'If / Else Condition', type: 'logic', color: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-300' },
                      { label: 'Knowledge Base Lookup', type: 'data', color: 'bg-purple-500/20 border-purple-500/30 text-purple-300' },
                      { label: 'Response Assembly', type: 'output', color: 'bg-amber-500/20 border-amber-500/30 text-amber-300' },
                    ].map((node, i) => (
                      <div key={i} className={`flex items-center gap-3 px-4 py-3 rounded-xl border ${node.color} animate-fade-in-up`}
                        style={{ animationDelay: `${i * 0.1}s` }}>
                        <div className={`w-2 h-2 rounded-full ${node.color.split(' ')[0]}`} />
                        <span className="text-sm font-medium">{node.label}</span>
                        <span className="text-[10px] uppercase tracking-wider opacity-60 ml-auto">{node.type}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 pt-3">
                      <div className="h-px flex-1 bg-gradient-to-r from-brand-500/40 via-purple-500/40 to-transparent" />
                      <ArrowRight size={14} className="text-brand-400" />
                    </div>
                    <div className="px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-300 text-sm font-medium">
                      AI Response → Delivered to user
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Knowledge Base & Integrations */}
      <section className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="absolute -inset-4 bg-gradient-to-l from-purple-500/10 via-brand-500/10 to-transparent rounded-3xl blur-2xl" />
              <div className="relative card p-1 overflow-hidden">
                <div className="bg-surface-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Globe size={18} className="text-brand-400" />
                    <span className="text-sm font-medium text-white">Connected Integrations</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {['PostgreSQL', 'Redis', 'S3', 'Slack', 'Email', 'Webhook', 'REST API', 'GraphQL', 'gRPC'].map((name) => (
                      <div key={name} className="px-3 py-2.5 rounded-xl bg-surface-900 border border-white/[0.06] text-center text-xs text-gray-400 hover:text-white hover:border-white/[0.12] transition-colors">
                        {name}
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-6 border-t border-white/[0.06]">
                    <div className="flex items-center gap-3 text-sm text-gray-400 mb-3">
                      <Database size={16} className="text-cyan-400" />
                      <span>Knowledge Base — 4 documents indexed</span>
                    </div>
                    {['Product Documentation.pdf', 'API Reference.md', 'Research Paper.pdf'].map((doc) => (
                      <div key={doc} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-850 transition-colors text-sm">
                        <div className="w-6 h-6 rounded bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-[10px] text-cyan-300">PDF</div>
                        <span className="text-gray-300">{doc}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-cyan-400 mb-4 block">Knowledge & Integrations</span>
              <h2 className="section-title text-white mb-4">Connect your data. Enhance your AI.</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Upload documents, connect databases, and integrate with your existing stack.
                Your AI workflows access real data in real time.
              </p>
              <ul className="space-y-4">
                {['RAG-ready knowledge bases with automatic chunking', '20+ pre-built integrations and webhook support', 'Real-time data sync for always-current results', 'Secure credential management with encryption'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Check size={18} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Analytics Preview */}
      <section className="py-24 lg:py-32 bg-surface-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.15em] text-emerald-400 mb-4 block">Analytics</span>
              <h2 className="section-title text-white mb-4">Monitor every execution</h2>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                Track performance, costs, and errors in real time. Detailed execution logs and
                metrics help you debug and optimize your AI workflows.
              </p>
              <ul className="space-y-4">
                {['Real-time execution monitoring', 'Cost tracking per model provider', 'Performance metrics and latency analysis', 'Detailed error logs with stack traces'].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <Check size={18} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-transparent rounded-3xl blur-2xl" />
              <div className="relative card p-1 overflow-hidden">
                <div className="bg-surface-800 rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <BarChart3 size={18} className="text-emerald-400" />
                      <span className="text-sm font-medium text-white">Execution Overview</span>
                    </div>
                    <span className="text-[10px] uppercase tracking-wider text-gray-500">Last 24h</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-6">
                    {[
                      { label: 'Total', value: '12,847', color: 'text-white' },
                      { label: 'Success', value: '99.2%', color: 'text-emerald-400' },
                      { label: 'Avg Latency', value: '1.2s', color: 'text-cyan-400' },
                    ].map((stat) => (
                      <div key={stat.label} className="px-3 py-3 rounded-xl bg-surface-900 border border-white/[0.06]">
                        <p className="text-xs text-gray-500 mb-1">{stat.label}</p>
                        <p className={`text-lg font-bold ${stat.color}`}>{stat.value}</p>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: 'GPT-4', executions: 5234, cost: 52.34, color: 'bg-brand-500' },
                      { name: 'Claude', executions: 3841, cost: 38.41, color: 'bg-purple-500' },
                      { name: 'Gemini', executions: 2104, cost: 12.62, color: 'bg-cyan-500' },
                      { name: 'Embeddings', executions: 1668, cost: 3.34, color: 'bg-amber-500' },
                    ].map((model) => (
                      <div key={model.name} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-surface-850 transition-colors">
                        <div className={`w-2 h-2 rounded-full ${model.color}`} />
                        <span className="text-sm text-gray-300 flex-1">{model.name}</span>
                        <span className="text-xs text-gray-500">{model.executions.toLocaleString()} exec</span>
                        <span className="text-xs text-gray-400">${model.cost.toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 lg:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title text-white mb-4">Simple, transparent pricing</h2>
            <p className="section-subtitle">Start free. Scale as you grow. No hidden fees or surprise charges.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING.map((plan) => (
              <div key={plan.name} className={`relative card-hover p-8 ${plan.popular ? 'border-brand-500/40 shadow-xl shadow-brand-500/10' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-brand-500 to-purple-600 rounded-full text-xs font-semibold text-white">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className="font-display text-lg font-semibold text-white mb-1">{plan.name}</h3>
                  <p className="text-sm text-gray-400 mb-4">{plan.description}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-4xl font-bold text-white">{plan.price}</span>
                    {plan.period && <span className="text-gray-500 text-sm">{plan.period}</span>}
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-gray-300">
                      <Check size={16} className="text-brand-400 mt-0.5 flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => navigate('/register')}
                  className={`w-full py-3 rounded-xl font-medium text-sm transition-all duration-300 ${
                    plan.popular
                      ? 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/20'
                      : 'border border-white/[0.08] text-gray-300 hover:text-white hover:border-white/[0.15]'
                  }`}>
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 bg-surface-900/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title text-white mb-4">Trusted by AI teams worldwide</h2>
            <p className="section-subtitle">See why engineering leaders choose NexusAI to build and deploy AI at scale.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((testimonial) => (
              <div key={testimonial.author} className="card-hover p-6 lg:p-8 flex flex-col">
                <div className="flex-1">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-brand-400 text-sm">★</span>
                    ))}
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">"{testimonial.quote}"</p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-white/[0.06]">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-500/30 to-purple-500/30 flex items-center justify-center text-xs font-semibold text-white">
                    {testimonial.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{testimonial.author}</p>
                    <p className="text-xs text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title text-white mb-4">Frequently asked questions</h2>
            <p className="section-subtitle">Everything you need to know about NexusAI.</p>
          </div>
          <div className="space-y-3">
            {FAQ.map((item, i) => (
              <div key={i} className="card overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left transition-colors hover:bg-white/[0.02]"
                >
                  <span className="text-white font-medium text-sm pr-4">{item.question}</span>
                  <ChevronDown size={16} className={`text-gray-500 transition-transform duration-300 flex-shrink-0 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-80' : 'max-h-0'}`}>
                  <p className="px-6 pb-5 text-sm text-gray-400 leading-relaxed">{item.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative card p-12 lg:p-16 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-brand-500/10 via-purple-500/5 to-cyan-500/10" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
            <div className="relative">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Ready to build with AI?
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
                Join thousands of teams using NexusAI to design, deploy, and monitor AI workflows. Start free, no credit card required.
              </p>
              <button onClick={() => navigate('/register')}
                className="btn-primary text-base !px-10 !py-4 !rounded-2xl shadow-2xl shadow-brand-500/25 group">
                Get Started Free
                <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">N</span>
                </div>
                <span className="font-display font-semibold text-lg text-white">NexusAI</span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                Build, deploy, and monitor AI applications visually. The unified platform for AI development.
              </p>
            </div>
            {[
              { title: 'Product', links: ['Features', 'Pricing', 'Changelog', 'Documentation'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact'] },
              { title: 'Legal', links: ['Privacy Policy', 'Terms of Service', 'Security', 'SOC 2'] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">{col.title}</h4>
                <ul className="space-y-3">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-gray-500 hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/[0.06]">
            <p className="text-xs text-gray-600">© 2026 NexusAI. All rights reserved.</p>
            <div className="flex items-center gap-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="text-gray-600 hover:text-white transition-colors">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
