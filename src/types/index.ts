export interface Startup {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage: string;
  location: string;
  founded: number;
  employees: string;
  website: string;
  logo: string;
  metrics: {
    revenue: string;
    growth_rate: string;
    burn_rate: string;
    runway: string;
    customers: number;
  };
  milestones: Milestone[];
  funding_progress: FundingProgress;
  team: TeamMember[];
  tags: string[];
  last_updated: string;
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  date: string;
  status: 'completed' | 'in_progress' | 'planned';
  type: 'product' | 'business' | 'funding' | 'team';
}

export interface FundingProgress {
  current_round: string;
  target_amount: number;
  raised_amount: number;
  investors_count: number;
  round_status: 'open' | 'closing_soon' | 'closed';
  timeline: FundingEvent[];
}

export interface FundingEvent {
  date: string;
  event: string;
  amount?: number;
  investor?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  linkedin?: string;
  image?: string;
}

export interface Investment {
  id: string;
  startup_id: string;
  startup_name: string;
  amount: number;
  date: string;
  status: 'active' | 'exited' | 'written_off';
  roi: number;
  equity_percentage: number;
  notes?: string;
}