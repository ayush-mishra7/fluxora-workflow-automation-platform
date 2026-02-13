import React from 'react';
import { ArrowLeft, Save, Play, Plus, Settings2, Webhook, Database, Slack, Menu, ChevronLeft, PlusCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Sidebar } from '../components/Sidebar';

export const WorkflowBuilder: React.FC = () => {
    const navigate = useNavigate();
    const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Mobile Sidebar - Reusing Sidebar for consistent nav access */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Builder Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-20 sticky top-0">
            <div className="flex items-center gap-4">
                {/* Mobile Trigger */}
                <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg">
                    <Menu size={24} />
                </button>

                <Link to="/workflows" className="hidden sm:flex text-slate-400 hover:text-slate-600 transition-colors p-2 hover:bg-slate-100 rounded-lg">
                    <ArrowLeft size={20} />
                </Link>
                <div className="h-6 w-px bg-slate-200 hidden sm:block"></div>
                <div>
                    <div className="flex items-center gap-2">
                        <h1 className="text-sm font-bold text-slate-900">New Lead Onboarding</h1>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-500 uppercase">Draft</span>
                    </div>
                    <p className="text-xs text-slate-500">Auto-saved 2 mins ago</p>
                </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
                <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <Settings2 size={18} className="mr-2" />
                    Settings
                </Button>
                <Button variant="secondary" size="sm">
                    <Save size={18} className="mr-2" />
                    <span className="hidden sm:inline">Save Draft</span>
                    <span className="sm:hidden">Save</span>
                </Button>
                <Button size="sm" className="shadow-lg shadow-primary-600/20">
                    <Play size={18} className="mr-2" />
                    <span className="hidden sm:inline">Activate Workflow</span>
                    <span className="sm:hidden">Active</span>
                </Button>
            </div>
        </header>

        {/* Builder Canvas (Vertical Flow) */}
        <div className="flex-1 overflow-y-auto bg-slate-50/50 flex justify-center py-12 px-4 relative scrollbar-thin scrollbar-thumb-slate-300">
            {/* Background Pattern */}
            <div className="absolute inset-0 pointer-events-none opacity-[0.4]" 
                style={{ backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)', backgroundSize: '24px 24px' }}>
            </div>

            <div className="w-full max-w-2xl space-y-8 relative z-10 pb-20">
                
                {/* START Label */}
                <div className="flex flex-col items-center">
                    <div className="px-4 py-1.5 bg-slate-200 text-slate-600 rounded-full text-xs font-bold uppercase tracking-wider mb-2 shadow-sm border border-slate-300/50">
                        Start
                    </div>
                    <div className="h-4 w-0.5 bg-slate-300"></div>
                </div>

                {/* Trigger Node */}
                <div className="group">
                    <Card className="border-l-4 border-l-pink-500 relative overflow-visible hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer">
                        {/* Status Dot */}
                        <div className="absolute -left-[27px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-pink-500 border-4 border-slate-50 shadow-sm z-10"></div>
                        <div className="absolute -left-[45px] top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                            TRIGGER
                        </div>

                        <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                <div className="p-3 bg-pink-50 text-pink-600 rounded-xl h-fit border border-pink-100">
                                    <Webhook size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Webhook Received</h3>
                                    <p className="text-slate-500 text-sm mt-1">Triggers when data is POSTed to the endpoint URL.</p>
                                </div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600"><Settings2 size={16} /></Button>
                        </div>
                    </Card>
                </div>

                {/* Connector */}
                <div className="h-10 w-0.5 bg-slate-300 mx-auto relative">
                     <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-slate-200 rounded-full p-1 text-slate-400 hover:text-primary-600 hover:border-primary-500 hover:scale-110 transition-all shadow-sm z-10">
                        <Plus size={14} />
                    </button>
                </div>
                
                {/* Condition / Step */}
                <div className="group">
                    <div className="flex justify-center mb-4">
                        <button className="group/btn flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-full text-sm font-medium text-slate-600 hover:border-primary-500 hover:text-primary-600 shadow-sm transition-all">
                            <PlusCircle size={18} className="text-slate-400 group-hover/btn:text-primary-500"/>
                            Add Condition
                        </button>
                    </div>
                </div>

                {/* Connector */}
                <div className="h-6 w-0.5 bg-slate-300 mx-auto"></div>

                {/* Action Node 1 */}
                <div className="group">
                     <Card className="border-l-4 border-l-indigo-500 relative hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer">
                        <div className="absolute -left-[27px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-indigo-500 border-4 border-slate-50 shadow-sm z-10"></div>
                        <div className="absolute -left-[45px] top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:block">
                            ACTION
                        </div>

                        <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl h-fit border border-indigo-100">
                                    <Database size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Query Database</h3>
                                    <p className="text-slate-500 text-sm mt-1">Fetch user details from PostgreSQL.</p>
                                </div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600"><Settings2 size={16} /></Button>
                        </div>
                    </Card>
                </div>

                 {/* Connector */}
                 <div className="h-10 w-0.5 bg-slate-300 mx-auto relative">
                     <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white border border-slate-200 rounded-full p-1 text-slate-400 hover:text-primary-600 hover:border-primary-500 hover:scale-110 transition-all shadow-sm z-10">
                        <Plus size={14} />
                    </button>
                </div>

                {/* Action Node 2 */}
                <div className="group">
                     <Card className="border-l-4 border-l-emerald-500 relative hover:shadow-xl hover:-translate-y-0.5 transition-all cursor-pointer">
                        <div className="absolute -left-[27px] top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-50 shadow-sm z-10"></div>
                        <div className="flex justify-between items-start">
                                <div className="flex gap-4">
                                <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl h-fit border border-emerald-100">
                                    <Slack size={24} />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900">Send Slack Notification</h3>
                                    <p className="text-slate-500 text-sm mt-1">Post message to #new-leads channel.</p>
                                </div>
                                </div>
                                <Button variant="ghost" size="sm" className="text-slate-400 hover:text-slate-600"><Settings2 size={16} /></Button>
                        </div>
                    </Card>
                </div>

                {/* End Connector */}
                <div className="h-8 w-0.5 bg-slate-300 mx-auto border-dashed border-l-2 border-slate-300 bg-transparent"></div>

                 {/* Add Action Main Button */}
                <div className="flex justify-center pb-8">
                    <button className="group flex items-center gap-2 px-5 py-3 bg-primary-600 text-white rounded-2xl text-sm font-bold hover:bg-primary-700 shadow-lg shadow-primary-600/30 transition-all hover:scale-105">
                        <Plus size={20} />
                        Add New Action
                    </button>
                </div>

            </div>
        </div>
      </div>
    </div>
  );
};