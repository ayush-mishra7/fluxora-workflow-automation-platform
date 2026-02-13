import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Zap, Activity, Shield, Globe, ArrowRight, CheckCircle,
  BarChart3, Layers, Sliders, TrendingUp,
  ChevronDown, ChevronUp, Terminal, Rocket, MessageSquare, Users
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { Card } from '../components/Card';

export const Landing: React.FC = () => {
  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const location = useLocation();

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  // Scroll to demo section if redirected from "View Demo"
  useEffect(() => {
    if (location.hash === '#demo') {
      const element = document.getElementById('demo-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-24 lg:pb-32">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-primary-100/50 rounded-full blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/5 hover:bg-slate-900/10 transition-colors text-slate-600 text-sm font-semibold mb-8 border border-slate-200 cursor-default">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-600"></span>
            </span>
            <span>Fluxora v2.0 is now live</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            Automate workflows, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">accelerate your future.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-8 leading-relaxed">
            For developers and teams who want to build, deploy, and scale event-driven automation without managing infrastructure.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-10">
            <Link to="/auth?mode=signup">
              <Button size="lg" className="w-full sm:w-auto shadow-xl shadow-primary-600/20 hover:shadow-primary-600/30 transition-all hover:-translate-y-1">
                Start Building Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <a href="#demo" onClick={(e) => {
              e.preventDefault();
              document.getElementById('demo-section')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              <Button variant="secondary" size="lg" className="w-full sm:w-auto hover:-translate-y-1 transition-transform">
                View Demo
              </Button>
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-slate-500 font-medium">
            <span className="flex items-center gap-1"><CheckCircle size={14} className="text-primary-600" /> No credit card required</span>
            <span className="flex items-center gap-1"><CheckCircle size={14} className="text-primary-600" /> Free plan available</span>
            <span className="flex items-center gap-1"><CheckCircle size={14} className="text-primary-600" /> Cancel anytime</span>
          </div>

          {/* Animated Dashboard Mockup */}
          <div id="demo-section" className="mt-20 relative px-4 scroll-mt-24">
            <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10 h-full w-full pointer-events-none"></div>
            <div className="relative mx-auto max-w-5xl rounded-2xl bg-slate-900 p-2 shadow-2xl shadow-indigo-500/20 border border-slate-800 transform hover:scale-[1.01] transition-transform duration-700 ease-in-out">
              <div className="rounded-xl overflow-hidden bg-slate-900 aspect-[16/9] relative group">
                {/* Animated Workflow Builder Preview */}
                <div className="w-full h-full bg-slate-950 relative overflow-hidden flex items-center justify-center select-none cursor-default">
                  {/* Grid Background */}
                  <div className="absolute inset-0 opacity-[0.03]"
                    style={{
                      backgroundImage: `radial-gradient(#94a3b8 1px, transparent 1px)`,
                      backgroundSize: '24px 24px'
                    }}>
                  </div>

                  {/* Connection Lines (SVG) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                    <defs>
                      <linearGradient id="line-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6366f1" stopOpacity="0" />
                        <stop offset="50%" stopColor="#818cf8" stopOpacity="1" />
                        <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
                      </linearGradient>
                      <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#475569" />
                      </marker>
                    </defs>

                    {/* Path 1: Trigger to Filter */}
                    <path d="M50% 18% V 38%" className="stroke-slate-700" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    {/* Animated Pulse 1 */}
                    <circle r="4" fill="#818cf8">
                      <animateMotion dur="3s" repeatCount="indefinite" path="M50% 18% V 38%" />
                    </circle>

                    {/* Path 2: Filter to CRM (Branch A) */}
                    <path d="M50% 54% V 62% H 25% V 72%" className="stroke-slate-700" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    <circle r="4" fill="#818cf8">
                      <animateMotion dur="3s" begin="1s" repeatCount="indefinite" path="M50% 54% V 62% H 25% V 72%" />
                    </circle>

                    {/* Path 3: Filter to Slack (Branch B) */}
                    <path d="M50% 54% V 62% H 75% V 72%" className="stroke-slate-700" strokeWidth="2" fill="none" markerEnd="url(#arrowhead)" />
                    <circle r="4" fill="#818cf8">
                      <animateMotion dur="3s" begin="1s" repeatCount="indefinite" path="M50% 54% V 62% H 75% V 72%" />
                    </circle>
                  </svg>

                  {/* Nodes Container - Using CSS Grid/Flex for positioning */}
                  <div className="relative z-10 w-full h-full p-8 font-mono text-xs md:text-sm">

                    {/* Node 1: Webhook Trigger */}
                    <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-48 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl shadow-indigo-500/10 flex items-center gap-3 animate-float">
                      <div className="p-2 bg-indigo-500/20 rounded-lg text-indigo-400">
                        <Zap size={18} />
                      </div>
                      <div>
                        <div className="text-slate-300 font-bold">New Lead Hook</div>
                        <div className="text-slate-500 text-[10px]">On HTTP POST</div>
                      </div>
                    </div>

                    {/* Node 2: Logic/Filter */}
                    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-48 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl shadow-blue-500/10 flex items-center gap-3 animate-float" style={{ animationDelay: '1s' }}>
                      <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                        <Sliders size={18} />
                      </div>
                      <div>
                        <div className="text-slate-300 font-bold">Filter Region</div>
                        <div className="text-slate-500 text-[10px]">If region == 'US'</div>
                      </div>
                    </div>

                    {/* Node 3: Update CRM */}
                    <div className="absolute top-[72%] left-[15%] md:left-[20%] w-48 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl shadow-green-500/10 flex items-center gap-3 animate-float" style={{ animationDelay: '2s' }}>
                      <div className="p-2 bg-green-500/20 rounded-lg text-green-400">
                        <Users size={18} />
                      </div>
                      <div>
                        <div className="text-slate-300 font-bold">Update CRM</div>
                        <div className="text-slate-500 text-[10px]">Add User Tag</div>
                      </div>
                    </div>

                    {/* Node 4: Send Slack */}
                    <div className="absolute top-[72%] right-[15%] md:right-[20%] w-48 bg-slate-900 border border-slate-700 rounded-xl p-3 shadow-xl shadow-pink-500/10 flex items-center gap-3 animate-float" style={{ animationDelay: '1.5s' }}>
                      <div className="p-2 bg-pink-500/20 rounded-lg text-pink-400">
                        <MessageSquare size={18} />
                      </div>
                      <div>
                        <div className="text-slate-300 font-bold">Team Notify</div>
                        <div className="text-slate-500 text-[10px]">Send to #sales</div>
                      </div>
                    </div>

                    {/* Success Toast */}
                    <div className="absolute bottom-6 right-6 bg-slate-800 border-l-4 border-green-500 text-white px-4 py-3 rounded shadow-2xl flex items-center gap-3 animate-fade-in-out opacity-0">
                      <CheckCircle size={16} className="text-green-500" />
                      <div>
                        <div className="font-bold text-xs">Workflow 29381 Executed</div>
                        <div className="text-[10px] text-slate-400">200ms • Successfully finished</div>
                      </div>
                    </div>
                  </div>

                </div>
                {/* Add Custom Styles for this component in-line or global, but inline for now to avoid side effects */}
                <style>{`
                        @keyframes float {
                            0%, 100% { transform: translateY(0) translateX(-50%); }
                            50% { transform: translateY(-5px) translateX(-50%); }
                        }
                        /* Custom Float for nodes that are NOT centered (remove translate-x-50) */
                        div:nth-child(3) { animation-name: float-left; }
                        div:nth-child(4) { animation-name: float-right; }

                        @keyframes float-left {
                             0%, 100% { transform: translateY(0); }
                             50% { transform: translateY(-5px); }
                        }
                         @keyframes float-right {
                             0%, 100% { transform: translateY(0); }
                             50% { transform: translateY(-5px); }
                        }

                        @keyframes fade-in-out {
                            0% { opacity: 0; transform: translateY(10px); }
                            10% { opacity: 1; transform: translateY(0); }
                            80% { opacity: 1; transform: translateY(0); }
                            100% { opacity: 0; transform: translateY(-10px); }
                        }
                        .animate-float {
                            animation: float 6s ease-in-out infinite;
                        }
                        .animate-fade-in-out {
                            animation: fade-in-out 4s ease-in-out infinite;
                            animation-delay: 2.5s;
                        }
                    `}</style>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-10 border-y border-slate-100 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-6">Trusted by innovative teams at</p>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
            {['Acme Corp', 'GlobalTech', 'Nebula', 'Circle', 'FoxRun'].map((logo, i) => (
              <span key={i} className="text-xl font-bold font-mono text-slate-700 flex items-center gap-2 cursor-default">
                <div className="w-6 h-6 bg-slate-300 rounded-full"></div> {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Automation in three simple steps</h2>
            <p className="text-lg text-slate-600">From idea to execution in minutes.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-slate-100 -z-10"></div>

            {[
              { icon: Layers, title: "1. Create Workflow", desc: "Use our visual builder to map out steps. Drag, drop, and configure nodes." },
              { icon: Zap, title: "2. Trigger Events", desc: "Connect webhooks, schedules, or API events to start your automation instantly." },
              { icon: Activity, title: "3. Monitor & Scale", desc: "Track execution logs in real-time and scale usage as your needs grow." }
            ].map((step, i) => (
              <div key={i} className="text-center group">
                <div className="w-24 h-24 mx-auto bg-white border border-slate-100 rounded-full flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 group-hover:border-primary-200 transition-all duration-300">
                  <step.icon size={32} className="text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for every team</h2>
            <p className="text-lg text-slate-600">Fluxora adapts to your specific needs.</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: Terminal, title: "Developers", desc: "Automate CI/CD, cron jobs, and backend logic without servers." },
              { icon: TrendingUp, title: "Marketing", desc: "Sync leads, automate email sequences, and track campaign ROI." },
              { icon: Rocket, title: "Startups", desc: "Build MVP features fast using low-code workflows." },
              { icon: Shield, title: "Enterprise", desc: "Secure, compliant automation with audit logs and RBAC." }
            ].map((useCase, i) => (
              <Card key={i} className="hover:-translate-y-2 transition-all duration-300 hover:shadow-lg border-t-4 border-t-transparent hover:border-t-primary-500">
                <useCase.icon className="h-10 w-10 text-slate-700 mb-4" />
                <h3 className="text-lg font-bold text-slate-900 mb-2">{useCase.title}</h3>
                <p className="text-slate-600 text-sm">{useCase.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid (Refined) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">Everything you need to scale</h2>
              <p className="text-lg text-slate-600">Powerful primitives for modern applications.</p>
            </div>
            <Link to="/features" className="hidden md:flex items-center text-primary-600 font-semibold hover:text-primary-700">
              View all features <ArrowRight size={16} className="ml-1" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Sliders, title: "Visual Control", desc: "Tweak parameters on the fly without deploying code." },
              { icon: Activity, title: "Real-time Logs", desc: "Live-stream execution logs with <200ms latency." },
              { icon: Shield, title: "SOC2 Security", desc: "Enterprise-grade encryption and access controls." },
              { icon: Globe, title: "Global Edge", desc: "Run logical checks close to your users." },
              { icon: Zap, title: "Instant Webhooks", desc: "Receive payloads and trigger actions instantly." },
              { icon: BarChart3, title: "ROI Analytics", desc: "Visualize credit usage and optimization paths." }
            ].map((feature, idx) => (
              <Card key={idx} className="group hover:border-primary-100 transition-colors">
                <div className="h-12 w-12 bg-slate-50 text-slate-700 group-hover:bg-primary-50 group-hover:text-primary-600 rounded-xl flex items-center justify-center mb-6 transition-colors">
                  <feature.icon size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-slate-900 py-12 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-800">
          <div>
            <div className="text-3xl font-bold text-primary-400 mb-1">10M+</div>
            <div className="text-slate-400 text-sm">Executions/Day</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-400 mb-1">99.99%</div>
            <div className="text-slate-400 text-sm">Uptime SLA</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-400 mb-1">&lt;200ms</div>
            <div className="text-slate-400 text-sm">Trigger Latency</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary-400 mb-1">5000+</div>
            <div className="text-slate-400 text-sm">Active Developers</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-50 -z-10"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary-600 rounded-3xl p-12 md:p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-primary-900/20 group">
            {/* Decorative Blobs */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-white opacity-[0.08] rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl group-hover:opacity-[0.12] transition-opacity"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-900 opacity-30 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

            <h2 className="text-3xl md:text-5xl font-bold mb-6 relative z-10">Ready to automate your workday?</h2>
            <p className="text-primary-100 text-xl mb-10 max-w-2xl mx-auto relative z-10 leading-relaxed">
              Join the community of developers saving thousands of hours. Start for free today.
            </p>
            <Link to="/auth?mode=signup" className="relative z-10 inline-block">
              <Button size="lg" className="bg-slate-900 text-white hover:bg-slate-800 border-0 h-14 px-8 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all font-bold">
                Get Started Now
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Frequently asked questions</h2>
          <div className="space-y-4">
            {[
              { q: "Is there a free plan?", a: "Yes! Our Free plan includes 1,000 executions per month and access to all basic nodes. No credit card required." },
              { q: "Can I self-host Fluxora?", a: "Currently, we operate as a managed cloud service. Enterprise plans offer dedicated instances or VPC peering." },
              { q: "How are credits calculated?", a: "Each execution consumes credits based on complexity. Simple triggers use 1 credit, while complex operations like PDF generation might use 5-10." },
              { q: "Do you offer support?", a: "All plans come with email support. Pro and Enterprise plans include priority response times and dedicated account managers." }
            ].map((item, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                <button onClick={() => toggleFaq(i)} className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-slate-50 transition-colors">
                  <span className="font-semibold text-slate-900">{item.q}</span>
                  {openFaq === i ? <ChevronUp className="text-slate-400" /> : <ChevronDown className="text-slate-400" />}
                </button>
                {openFaq === i && (
                  <div className="p-6 pt-0 text-slate-600 bg-slate-50/50 border-t border-slate-100 animate-in slide-in-from-top-2 duration-200">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};