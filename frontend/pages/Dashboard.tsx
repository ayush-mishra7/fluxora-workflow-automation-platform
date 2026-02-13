import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowUpRight, Plus, CheckCircle2, AlertTriangle, XCircle, ChevronRight, Activity, Zap, FileText, Edit3 } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MOCK_USER } from '../constants';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="p-4 lg:p-10 max-w-[1600px] mx-auto space-y-8">
      {/* Header with CTA */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Control Center</h1>
          <p className="text-slate-500 mt-2 text-lg">Welcome back, {MOCK_USER.name}. Manage your automation ecosystem.</p>
        </div>
        <div className="flex gap-3">
             <Button onClick={() => navigate('/builder')} className="shadow-primary-500/25 w-full md:w-auto">
                <Plus className="mr-2" size={20}/>
                Create Workflow
             </Button>
        </div>
      </div>

      {/* Workflow Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Active Workflows */}
          <div onClick={() => navigate('/workflows')} className="group cursor-pointer">
            <Card className="h-full border-l-4 border-l-emerald-500 hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                    <Activity size={80} className="text-emerald-600" />
                </div>
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-2xl">
                        <Zap size={24} />
                    </div>
                    <span className="flex items-center text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 animate-pulse"></div>
                        Operational
                    </span>
                </div>
                <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">12</h3>
                <p className="text-slate-500 font-medium mt-1">Active Workflows</p>
            </Card>
          </div>

          {/* Drafts */}
           <div onClick={() => navigate('/workflows')} className="group cursor-pointer">
            <Card className="h-full border-l-4 border-l-slate-400 hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                    <Edit3 size={80} className="text-slate-600" />
                </div>
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-slate-100 text-slate-600 rounded-2xl">
                        <FileText size={24} />
                    </div>
                    <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full border border-slate-200">
                        In Progress
                    </span>
                </div>
                <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">4</h3>
                <p className="text-slate-500 font-medium mt-1">Draft Workflows</p>
            </Card>
          </div>

          {/* Failed / Issues */}
           <div onClick={() => navigate('/logs')} className="group cursor-pointer">
            <Card className="h-full border-l-4 border-l-rose-500 hover:shadow-xl hover:-translate-y-1 transition-all relative overflow-hidden">
                 <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                    <AlertTriangle size={80} className="text-rose-600" />
                </div>
                <div className="flex items-center justify-between mb-4">
                    <div className="p-3 bg-rose-50 text-rose-600 rounded-2xl">
                        <AlertTriangle size={24} />
                    </div>
                     <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-100">
                        Action Required
                    </span>
                </div>
                <h3 className="text-4xl font-extrabold text-slate-900 tracking-tight">1</h3>
                <p className="text-slate-500 font-medium mt-1">Failed Execution</p>
            </Card>
          </div>
      </div>
      
      {/* Quick Actions & Recent */}
      <div className="grid lg:grid-cols-3 gap-8">
         <Card className="lg:col-span-2 flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-bold text-slate-900">Recent System Activity</h3>
                <Button variant="ghost" size="sm" onClick={() => navigate('/logs')} className="text-primary-600 hover:text-primary-700 hover:bg-primary-50">
                    View Logs <ArrowUpRight size={16} className="ml-1" />
                </Button>
            </div>
             <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} onClick={() => navigate('/logs')} className="group flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-primary-200 hover:bg-primary-50/30 transition-all cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center shrink-0 ${i === 2 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                {i === 2 ? <XCircle size={20} /> : <CheckCircle2 size={20} />}
                            </div>
                            <div className="min-w-0">
                                <h4 className="font-bold text-slate-900 group-hover:text-primary-700 transition-colors truncate">
                                    {i === 2 ? 'New Lead Onboarding Failed' : 'Weekly Data Sync'}
                                </h4>
                                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                                    <span className="font-medium text-slate-600">Webhook Trigger</span>
                                    <span className="hidden sm:inline">•</span>
                                    <span>2 mins ago</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 pl-4 shrink-0">
                            <span className="hidden sm:inline-block text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">id: {4920+i}</span>
                            <ChevronRight size={18} className="text-slate-300 group-hover:text-primary-400" />
                        </div>
                    </div>
                ))}
            </div>
         </Card>

         <Card className="bg-slate-900 text-white relative overflow-hidden border-0 flex flex-col justify-between min-h-[300px]">
             <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 opacity-20 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500 opacity-10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>
             
             <div className="relative z-10">
                <h3 className="text-xl font-bold mb-1">Plan Usage</h3>
                <p className="text-slate-400 text-sm">Pro Plan • Resets in 12 days</p>
             </div>
             
             <div className="relative z-10 py-8">
                  <div className="flex items-end gap-2 mb-4">
                     <span className="text-5xl font-extrabold tracking-tight">84%</span>
                     <span className="text-slate-400 mb-2 font-medium">used</span>
                 </div>
                 <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden shadow-inner">
                     <div className="bg-gradient-to-r from-primary-500 to-indigo-400 h-3 rounded-full w-[84%] shadow-lg shadow-primary-500/50"></div>
                 </div>
                 <div className="mt-4 flex justify-between text-xs font-medium text-slate-400">
                     <span>8,450 Executions</span>
                     <span>10,000 Limit</span>
                 </div>
             </div>

             <div className="relative z-10 mt-auto">
                <Button variant="secondary" className="w-full bg-white/10 text-white border-white/10 hover:bg-white/20 hover:text-white hover:border-white/20 backdrop-blur-sm">
                    Upgrade Plan
                </Button>
             </div>
         </Card>
      </div>
    </div>
  );
};