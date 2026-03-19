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
      {/* // FAQ Section - Add before footer */}
<section className="relative py-24 lg:py-32 border-t border-slate-800/50">
  {/* Background */}
  <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-slate-900/30 to-slate-950 pointer-events-none" />
  
  <div className="relative max-w-3xl mx-auto px-6 lg:px-8">
    {/* Section Header */}
    <div className="text-center mb-16">
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-6">
        <span className="text-sm font-medium text-purple-300">Got Questions?</span>
      </div>
      
      <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6">
        Frequently asked{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
          questions
        </span>
      </h2>
      
      <p className="text-lg text-slate-400 leading-relaxed">
        Everything you need to know about Nexus. Got a specific question looking for? 
        Reach out to our support team.
      </p>
    </div>

    {/* FAQ Items */}
    <div className="space-y-4">
      {[
        {
          question: "How does the AI-powered analytics work?",
          answer: "Our AI engine processes your data in real-time, identifying patterns and generating predictive insights. It uses machine learning models trained on millions of data points to provide accurate forecasting and anomaly detection. All processing happens securely with your privacy as our top priority."
        },
        {
          question: "Can I integrate Nexus with my existing tools?",
          answer: "Absolutely. Nexus offers native integrations with 100+ popular tools including Slack, GitHub, Figma, Notion, and all major cloud providers. Our REST API and webhooks allow you to build custom integrations for any workflow. Most integrations take less than 5 minutes to set up."
        },
        {
          question: "What security measures are in place?",
          answer: "Security is built into every layer. We use AES-256 encryption at rest and TLS 1.3 in transit. We're SOC 2 Type II certified, GDPR compliant, and offer features like SSO, 2FA, and audit logs. Enterprise customers can opt for dedicated infrastructure with zero-knowledge architecture."
        },
        {
          question: "Is there a free trial available?",
          answer: "Yes! Every new account starts with a 14-day free trial of our Pro plan with full feature access. No credit card required. After the trial, you can choose to upgrade or continue with our generous free tier forever."
        },
        {
          question: "How does pricing work for teams?",
          answer: "We offer per-seat pricing with volume discounts for larger teams. Annual billing saves you 20%. Enterprise plans include custom pricing based on your specific needs, dedicated support, and SLA guarantees. Contact our sales team for a personalized quote."
        },
        {
          question: "What happens to my data if I cancel?",
          answer: "You maintain full ownership of your data. If you cancel, you can export everything in standard formats (JSON, CSV, PDF) within 30 days. After that period, data is permanently deleted from our servers according to our data retention policy."
        }
      ].map((faq, index) => (
        <details 
          key={index}
          className="group rounded-xl bg-slate-900/40 border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-300 open:border-indigo-500/50 open:bg-slate-900/60 backdrop-blur-sm"
        >
          <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer list-none">
            <h3 className="text-lg font-semibold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-400 group-hover:to-purple-400 transition-all duration-300 pr-4">
              {faq.question}
            </h3>
            
            <div className="w-8 h-8 rounded-full bg-slate-800/50 border border-slate-700 flex items-center justify-center flex-shrink-0 group-hover:border-indigo-500/50 group-hover:bg-indigo-500/10 transition-all duration-300 group-open:rotate-45 group-open:bg-indigo-500 group-open:border-indigo-500">
              <svg 
                className="w-4 h-4 text-slate-400 group-hover:text-indigo-400 group-open:text-white transition-colors duration-300" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </summary>
          
          <div className="px-6 pb-6">
            <div className="h-px bg-slate-800/50 mb-4" />
            <p className="text-slate-400 leading-relaxed text-base">
              {faq.answer}
            </p>
          </div>
        </details>
      ))}
    </div>

    {/* Contact CTA */}
    <div className="mt-12 text-center p-8 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 backdrop-blur-sm">
      <h3 className="text-xl font-bold text-white mb-2">Still have questions?</h3>
      <p className="text-slate-400 mb-6">Our team is here to help you get started</p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-semibold text-white text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300">
          Contact Support
        </button>
        <button className="px-6 py-3 bg-slate-900/50 border border-slate-700 rounded-full font-semibold text-white text-sm hover:bg-slate-800 hover:border-slate-600 transition-all duration-300">
          View Documentation
        </button>
      </div>
    </div>
  </div>
</section>
      {/* // Footer Section - Add to your page */}
<footer className="relative border-t border-slate-800/50 bg-slate-950">
  {/* Background gradient */}
  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-slate-950 pointer-events-none" />
  
  <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
    {/* Main Footer Content */}
    <div className="py-16 lg:py-20 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
      {/* Brand Column */}
      <div className="col-span-2 md:col-span-4 lg:col-span-2 space-y-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight">Nexus</span>
        </div>
        
        <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
          Building the future of intelligent tools. Empowering teams to create, scale, and innovate without limits.
        </p>
        
        {/* Social Links */}
        <div className="flex items-center gap-4">
          {[
            { name: 'Twitter', icon: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z' },
            { name: 'GitHub', icon: 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z' },
            { name: 'Discord', icon: 'M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z' },
            { name: 'LinkedIn', icon: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z' }
          ].map((social) => (
            <a
              key={social.name}
              href="#"
              className="w-10 h-10 rounded-lg bg-slate-900/50 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-300"
              aria-label={social.name}
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d={social.icon} />
              </svg>
            </a>
          ))}
        </div>
      </div>

      {/* Product Links */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Product</h4>
        <ul className="space-y-3">
          {['Features', 'Integrations', 'Pricing', 'Changelog', 'Docs'].map((item) => (
            <li key={item}>
              <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors duration-300">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Company Links */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Company</h4>
        <ul className="space-y-3">
          {['About', 'Blog', 'Careers', 'Press', 'Partners'].map((item) => (
            <li key={item}>
              <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors duration-300">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Resources Links */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-white uppercase tracking-wider">Resources</h4>
        <ul className="space-y-3">
          {['Community', 'Contact', 'Support', 'Status', 'Terms'].map((item) => (
            <li key={item}>
              <a href="#" className="text-sm text-slate-400 hover:text-indigo-400 transition-colors duration-300">
                {item}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>

    {/* Newsletter Section */}
    <div className="py-8 border-t border-slate-800/50">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center md:text-left">
          <h4 className="text-lg font-semibold text-white">Stay ahead of the curve</h4>
          <p className="text-sm text-slate-400">Get the latest updates on features and releases.</p>
        </div>
        
        <form className="flex gap-3 w-full md:w-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 md:w-64 px-4 py-3 rounded-lg bg-slate-900/50 border border-slate-800 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all duration-300"
          />
          <button className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg font-semibold text-white text-sm hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 whitespace-nowrap">
            Subscribe
          </button>
        </form>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="py-6 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-sm text-slate-500">
        © 2024 Nexus Inc. All rights reserved.
      </p>
      
      <div className="flex items-center gap-6 text-sm text-slate-500">
        <a href="#" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Terms of Service</a>
        <a href="#" className="hover:text-slate-300 transition-colors">Cookies</a>
      </div>
    </div>
  </div>
</footer>
    </main>
  );
}