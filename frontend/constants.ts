import { WorkflowStatus, ExecutionStatus, User, Workflow, ExecutionLog } from './types';

export const MOCK_USER: User = {
  id: 'u_123',
  name: 'Ayush Mishra',
  email: 'ayush@fluxora.com',
  avatar: 'https://picsum.photos/200/200',
  plan: 'Pro',
  creditsUsed: 8450,
  creditsLimit: 10000,
};

export const MOCK_WORKFLOWS: Workflow[] = [
  {
    id: 'wf_1',
    name: 'New Lead Onboarding',
    description: 'Triggers when a new user signs up via Typeform.',
    status: WorkflowStatus.ACTIVE,
    lastRun: '2 mins ago',
    stepsCount: 5,
    successRate: 98,
  },
  {
    id: 'wf_2',
    name: 'Daily Revenue Report',
    description: 'Compiles Stripe data and sends to Slack.',
    status: WorkflowStatus.ACTIVE,
    lastRun: '1 day ago',
    stepsCount: 3,
    successRate: 100,
  },
  {
    id: 'wf_3',
    name: 'Customer Support Routing',
    description: 'Analyzes email sentiment and tags tickets in Zendesk.',
    status: WorkflowStatus.INACTIVE,
    lastRun: '5 days ago',
    stepsCount: 8,
    successRate: 92,
  },
  {
    id: 'wf_4',
    name: 'Sync CRM to Google Sheets',
    description: 'Backups Salesforce contacts weekly.',
    status: WorkflowStatus.DRAFT,
    lastRun: '-',
    stepsCount: 2,
    successRate: 0,
  },
];

export const MOCK_EXECUTIONS: ExecutionLog[] = [
  {
    id: 'ex_1',
    workflowId: 'wf_1',
    workflowName: 'New Lead Onboarding',
    status: ExecutionStatus.SUCCESS,
    startedAt: '2026-05-10 14:30:00',
    duration: '1.2s',
    trigger: 'Webhook',
  },
  {
    id: 'ex_2',
    workflowId: 'wf_2',
    workflowName: 'Daily Revenue Report',
    status: ExecutionStatus.SUCCESS,
    startedAt: '2026-05-10 09:00:00',
    duration: '4.5s',
    trigger: 'Schedule',
  },
  {
    id: 'ex_3',
    workflowId: 'wf_1',
    workflowName: 'New Lead Onboarding',
    status: ExecutionStatus.FAILED,
    startedAt: '2026-05-10 14:25:00',
    duration: '0.8s',
    trigger: 'Webhook',
  },
  {
    id: 'ex_4',
    workflowId: 'wf_3',
    workflowName: 'Customer Support Routing',
    status: ExecutionStatus.RUNNING,
    startedAt: '2026-05-10 14:32:00',
    duration: '...',
    trigger: 'Email',
  },
];

export const CHART_DATA = [
  { name: 'Mon', executions: 400 },
  { name: 'Tue', executions: 300 },
  { name: 'Wed', executions: 550 },
  { name: 'Thu', executions: 450 },
  { name: 'Fri', executions: 700 },
  { name: 'Sat', executions: 200 },
  { name: 'Sun', executions: 150 },
];