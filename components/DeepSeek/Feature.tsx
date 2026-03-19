// app/page.tsx (updated with Features section)
import Image from 'next/image';
import { ArrowRight, Play, Sparkles, Zap, Shield, Globe, Layers, Cpu, Lock } from 'lucide-react';

export default function HeroPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">Nexus</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#" className="hover:text-white transition-colors">Features</a>
            <a href="#" className="hover:text-white transition-colors">Solutions</a>
            <a href="#" className="hover:text-white transition-colors">Pricing</a>
            <a href="#" className="hover:text-white transition-colors">About</a>
          </div>
          <button className="px-6 py-2.5 bg-white text-slate-950 rounded-full text-sm font-semibold hover:bg-slate-200 transition-colors">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="space-y-8 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-slate-700/50 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-medium text-slate-300">Now with AI-Powered Analytics</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                Build faster with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                  intelligent
                </span>{' '}
                tools
              </h1>

              <p className="text-lg lg:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Transform your workflow with our next-generation platform. 
                Designed for teams who demand excellence and speed in every pixel.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button className="group px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
                  Start Building Free
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="group px-8 py-4 bg-slate-900/50 border border-slate-700 rounded-full font-semibold text-white hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 flex items-center justify-center gap-2 backdrop-blur-sm">
                  <Play className="w-5 h-5 fill-current" />
                  Watch Demo
                </button>
              </div>

              <div className="pt-8 border-t border-slate-800/50">
                <p className="text-sm text-slate-500 mb-4">Trusted by innovative teams at</p>
                <div className="flex flex-wrap justify-center lg:justify-start gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                  {['Vercel', 'Stripe', 'Notion', 'Figma', 'Linear'].map((company) => (
                    <span key={company} className="text-lg font-bold text-slate-400 hover:text-white transition-colors">
                      {company}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800/50 shadow-2xl shadow-indigo-500/10 bg-slate-900/50 backdrop-blur-sm">
                <div className="aspect-[4/3] bg-gradient-to-br from-slate-900 to-slate-800 p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                    <div className="flex-1 h-8 bg-slate-800 rounded-lg ml-4" />
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-32 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-xl border border-indigo-500/20 flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-indigo-500/30 flex items-center justify-center">
                          <Sparkles className="w-8 h-8 text-indigo-400" />
                        </div>
                        <div className="h-4 w-32 bg-slate-700 rounded mx-auto" />
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="h-24 bg-slate-800/50 rounded-lg border border-slate-700/50" />
                      ))}
                    </div>
                    <div className="h-40 bg-slate-800/30 rounded-xl border border-slate-700/30" />
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-2xl shadow-xl flex items-center justify-center animate-bounce">
                  <span className="text-2xl font-bold text-slate-950">98%</span>
                </div>
                <div className="absolute -bottom-4 -left-4 px-4 py-3 bg-slate-800 rounded-xl border border-slate-700 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-red-400" />
                  <div>
                    <div className="text-sm font-semibold">New user</div>
                    <div className="text-xs text-slate-400">Just joined</div>
                  </div>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-3xl blur-2xl opacity-20 -z-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 lg:py-32 border-t border-slate-800/50">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/50 to-slate-950 pointer-events-none" />
        
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-6">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span className="text-sm font-medium text-indigo-300">Powerful Features</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
              Everything you need to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
                scale faster
              </span>
            </h2>
            
            <p className="text-lg text-slate-400 leading-relaxed">
              Our platform combines cutting-edge technology with intuitive design, 
              giving you the tools to build, deploy, and grow without limits.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              {
                icon: Zap,
                title: "Lightning Fast",
                description: "Optimized performance with edge computing and global CDN distribution for sub-second load times.",
                gradient: "from-amber-400 to-orange-500"
              },
              {
                icon: Shield,
                title: "Enterprise Security",
                description: "Bank-grade encryption, SOC 2 compliance, and advanced threat detection built into every layer.",
                gradient: "from-emerald-400 to-cyan-500"
              },
              {
                icon: Globe,
                title: "Global Scale",
                description: "Deploy to 35+ regions worldwide with automatic failover and 99.99% uptime guarantee.",
                gradient: "from-blue-400 to-indigo-500"
              },
              {
                icon: Layers,
                title: "Smart Automation",
                description: "AI-powered workflows that adapt to your patterns and automate repetitive tasks seamlessly.",
                gradient: "from-purple-400 to-pink-500"
              },
              {
                icon: Cpu,
                title: "Real-time Analytics",
                description: "Live dashboards with predictive insights and customizable reports for data-driven decisions.",
                gradient: "from-rose-400 to-red-500"
              },
              {
                icon: Lock,
                title: "Privacy First",
                description: "GDPR compliant by design. Your data stays yours with zero-knowledge architecture options.",
                gradient: "from-teal-400 to-emerald-500"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative p-8 rounded-2xl bg-slate-900/40 border border-slate-800/50 hover:border-indigo-500/50 hover:bg-slate-900/60 transition-all duration-500 backdrop-blur-sm"
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/5 group-hover:to-purple-500/5 transition-all duration-500" />
                
                <div className="relative">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} p-0.5 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-xl bg-slate-950 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-400 leading-relaxed text-sm lg:text-base">
                    {feature.description}
                  </p>

                  {/* Learn more link */}
                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-indigo-400 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <p className="text-slate-500 mb-6">And much more...</p>
            <button className="px-8 py-4 bg-slate-800/50 border border-slate-700 rounded-full font-semibold text-white hover:bg-slate-800 hover:border-slate-600 transition-all duration-300 inline-flex items-center gap-2">
              View All Features
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}