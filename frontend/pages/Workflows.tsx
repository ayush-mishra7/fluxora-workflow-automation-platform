import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Play, Pause, Edit3, Trash2, Clock, BarChart2, MoreHorizontal, Zap } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { MOCK_WORKFLOWS } from '../constants';
import { WorkflowStatus } from '../types';

export const Workflows: React.FC = () => {
    const navigate = useNavigate();
  // Local state to simulate toggling for UI demo
  const [workflows, setWorkflows] = useState(MOCK_WORKFLOWS);

  const toggleWorkflow = (id: string) => {
    setWorkflows(prev => prev.map(wf => {
      if (wf.id === id) {
        return {
          ...wf,
          status: wf.status === WorkflowStatus.ACTIVE ? WorkflowStatus.INACTIVE : WorkflowStatus.ACTIVE
        };
      }
      return wf;
    }));
  };

  return (
    <div className="p-4 lg:p-10 max-w-[1600px] mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Workflows</h1>
          <p className="text-slate-500 mt-1">Manage and monitor your automation pipelines.</p>
        </div>
        <Link to="/builder">
            <Button className="w-full sm:w-auto shadow-lg shadow-primary-600/20">
            <Plus size={20} className="mr-2" />
            Create Workflow
            </Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {workflows.map((wf) => (
          <Card key={wf.id} className="group relative flex flex-col md:flex-row md:items-center gap-6 border hover:border-primary-200 transition-all hover:shadow-md p-5">
            
            {/* Status Indicator Bar */}
            <div className={`absolute left-0 top-0 bottom-0 w-1.5 rounded-l-3xl ${
                wf.status === WorkflowStatus.ACTIVE ? 'bg-emerald-500' : 
                wf.status === WorkflowStatus.INACTIVE ? 'bg-slate-300' : 'bg-amber-400'
            }`} />

            {/* Icon & Info */}
            <div className="flex-1 flex items-start gap-4">
                 <div className={`p-3 rounded-xl shrink-0 ${
                    wf.status === WorkflowStatus.ACTIVE ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-500'
                 }`}>
                     {wf.status === WorkflowStatus.ACTIVE ? <Play size={24} fill="currentColor" className="opacity-20"/> : <Pause size={24} />}
                     {wf.status === WorkflowStatus.ACTIVE && <div className="absolute inset-0 flex items-center justify-center"><Zap size={20}/></div>}
                 </div>
                 <div>
                     <h3 className="text-lg font-bold text-slate-900 group-hover:text-primary-700 transition-colors cursor-pointer" onClick={() => navigate('/builder')}>{wf.name}</h3>
                     <p className="text-slate-500 text-sm mt-1 max-w-xl">{wf.description}</p>
                 </div>
            </div>

            {/* Metadata */}
            <div className="flex items-center gap-6 text-sm text-slate-500 border-t md:border-t-0 border-slate-100 pt-4 md:pt-0">
                <div className="flex items-center gap-2" title="Last Run">
                    <Clock size={16} className="text-slate-400" />
                    <span>{wf.lastRun}</span>
                </div>
                <div className="flex items-center gap-2" title="Success Rate">
                    <BarChart2 size={16} className="text-slate-400" />
                    <span className={wf.successRate > 90 ? 'text-emerald-600 font-medium' : 'text-slate-600'}>{wf.successRate}%</span>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-slate-100 pt-4 md:pt-0">
                
                {/* Toggle Switch */}
                <div className="flex items-center gap-3">
                    <span className={`text-xs font-bold uppercase tracking-wider ${wf.status === WorkflowStatus.ACTIVE ? 'text-emerald-600' : 'text-slate-400'}`}>
                        {wf.status}
                    </span>
                    <button 
                        onClick={() => toggleWorkflow(wf.id)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${
                            wf.status === WorkflowStatus.ACTIVE ? 'bg-emerald-500' : 'bg-slate-200'
                        }`}
                    >
                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition shadow-sm ${
                            wf.status === WorkflowStatus.ACTIVE ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                    </button>
                </div>

                <div className="h-8 w-px bg-slate-200 hidden md:block"></div>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" onClick={() => navigate('/builder')} className="text-slate-500 hover:text-primary-600">
                        <Edit3 size={18} />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-slate-500 hover:text-rose-600">
                        <Trash2 size={18} />
                    </Button>
                </div>
            </div>

          </Card>
        ))}
      </div>
    </div>
  );
};