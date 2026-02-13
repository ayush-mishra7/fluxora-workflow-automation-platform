import React from 'react';
import { MOCK_EXECUTIONS } from '../constants';
import { ExecutionStatus } from '../types';
import { Card } from '../components/Card';
import { Search, Filter, RefreshCw } from 'lucide-react';
import { Button } from '../components/Button';

export const ExecutionLogs: React.FC = () => {
  return (
    <div className="p-6 lg:p-10 max-w-[1600px] mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
           <h1 className="text-3xl font-bold text-slate-900">Execution Logs</h1>
           <p className="text-slate-500 mt-1">Real-time history of your workflow runs.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="secondary" size="sm"><RefreshCw size={16} className="mr-2"/> Refresh</Button>
            <Button variant="secondary" size="sm"><Filter size={16} className="mr-2"/> Filter</Button>
        </div>
      </div>

      <Card className="overflow-hidden" noPadding>
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
            <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                    type="text" 
                    placeholder="Search by ID or Workflow Name..." 
                    className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
            </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-500 font-medium">
                    <tr>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Workflow</th>
                        <th className="px-6 py-4">Trigger</th>
                        <th className="px-6 py-4">Duration</th>
                        <th className="px-6 py-4">Time</th>
                        <th className="px-6 py-4">ID</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {MOCK_EXECUTIONS.map((ex) => (
                        <tr key={ex.id} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-6 py-4">
                                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                                    ${ex.status === ExecutionStatus.SUCCESS ? 'bg-emerald-50 text-emerald-700' :
                                      ex.status === ExecutionStatus.FAILED ? 'bg-rose-50 text-rose-700' :
                                      'bg-blue-50 text-blue-700'}`}>
                                    {ex.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 font-medium text-slate-900">{ex.workflowName}</td>
                            <td className="px-6 py-4 text-slate-500">{ex.trigger}</td>
                            <td className="px-6 py-4 text-slate-500">{ex.duration}</td>
                            <td className="px-6 py-4 text-slate-500">{ex.startedAt}</td>
                            <td className="px-6 py-4 text-slate-400 font-mono text-xs">{ex.id}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500">
            <span>Showing 4 of 128 results</span>
            <div className="flex gap-2">
                <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-50">Previous</button>
                <button className="px-3 py-1 border border-slate-200 rounded-lg hover:bg-slate-50">Next</button>
            </div>
        </div>
      </Card>
    </div>
  );
};