import api from './api';
import { User, Workflow, ExecutionLog, StatCardData, WorkflowStatus, ExecutionStatus } from '../types';
import { Activity, Zap, BarChart3, CreditCard } from 'lucide-react';

// Helper to map Plan string
const mapPlan = (plan: string): 'Free' | 'Pro' | 'Enterprise' => {
  const p = plan ? plan.toLowerCase() : 'free';
  if (p === 'pro') return 'Pro';
  if (p === 'enterprise') return 'Enterprise';
  return 'Free';
};

// Helper to map Workflow Status
const mapWorkflowStatus = (status: string): WorkflowStatus => {
  if (status === 'ACTIVE') return WorkflowStatus.ACTIVE;
  if (status === 'DRAFT') return WorkflowStatus.DRAFT;
  return WorkflowStatus.INACTIVE;
};

// Helper to map Execution Status
const mapExecutionStatus = (status: string): ExecutionStatus => {
  if (status === 'SUCCESS') return ExecutionStatus.SUCCESS;
  if (status === 'FAILED') return ExecutionStatus.FAILED;
  if (status === 'RUNNING') return ExecutionStatus.RUNNING;
  return ExecutionStatus.PENDING;
};

export const mockApi = {
  getUser: async (): Promise<User> => {
    const response = await api.get<any>('/auth/me');
    return {
      ...response.data,
      plan: mapPlan(response.data.plan)
    };
  },
  getWorkflows: async (): Promise<Workflow[]> => {
    const response = await api.get<any[]>('/workflows');
    return response.data.map((w) => ({
      ...w,
      status: mapWorkflowStatus(w.status),
      lastRun: w.lastRun || 'Never',
      successRate: w.successRate || 0
    }));
  },
  getExecutions: async (): Promise<ExecutionLog[]> => {
    const response = await api.get<any[]>('/executions');
    return response.data.map((e) => ({
      ...e,
      status: mapExecutionStatus(e.status)
    }));
  },
  getStats: async (): Promise<StatCardData[]> => {
    const response = await api.get<any>('/stats');
    const s = response.data;
    return [
      {
        title: 'Active Workflows',
        value: s.activeWorkflows,
        change: 0, // Backend doesn't send change yet
        trend: 'neutral',
        icon: Activity
      },
      {
        title: 'Total Executions',
        value: s.totalExecutions,
        change: 0,
        trend: 'up',
        icon: Zap
      },
      {
        title: 'Success Rate',
        value: s.successRate + '%',
        change: 0,
        trend: 'up',
        icon: BarChart3
      },
      {
        title: 'Credits Used',
        value: s.creditsUsed,
        change: 0,
        trend: 'down',
        icon: CreditCard
      },
    ];
  },
  login: async (email: string, password: string): Promise<any> => {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
    }
    return response.data;
  }
};