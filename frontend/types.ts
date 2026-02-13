export enum WorkflowStatus {
  ACTIVE = 'Active',
  INACTIVE = 'Inactive',
  DRAFT = 'Draft'
}

export enum ExecutionStatus {
  SUCCESS = 'Success',
  FAILED = 'Failed',
  RUNNING = 'Running',
  PENDING = 'Pending'
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  plan: 'Free' | 'Pro' | 'Enterprise';
  creditsUsed: number;
  creditsLimit: number;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: WorkflowStatus;
  lastRun: string;
  stepsCount: number;
  successRate: number;
}

export interface ExecutionLog {
  id: string;
  workflowId: string;
  workflowName: string;
  status: ExecutionStatus;
  startedAt: string;
  duration: string;
  trigger: string;
}

export interface StatCardData {
  title: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
  icon: any;
}