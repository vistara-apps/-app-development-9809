import { Startup, Investment } from '../types';

export const mockStartups: Startup[] = [
  {
    id: '1',
    name: 'HealthFlow AI',
    description: 'AI-powered healthcare workflow optimization platform that reduces administrative burden by 60% and improves patient outcomes.',
    industry: 'HealthTech',
    stage: 'Series A',
    location: 'San Francisco, CA',
    founded: 2021,
    employees: '25-50',
    website: 'https://healthflow.ai',
    logo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=150&h=150&fit=crop',
    metrics: {
      revenue: '$2.1M ARR',
      growth_rate: '15% MoM',
      burn_rate: '$180K/month',
      runway: '18 months',
      customers: 87
    },
    milestones: [
      {
        id: '1',
        title: 'Series A Funding',
        description: 'Raised $8M in Series A funding',
        date: '2024-02-15',
        status: 'completed',
        type: 'funding'
      },
      {
        id: '2',
        title: 'Enterprise Launch',
        description: 'Launch enterprise tier with advanced analytics',
        date: '2024-04-01',
        status: 'in_progress',
        type: 'product'
      }
    ],
    funding_progress: {
      current_round: 'Series A Extension',
      target_amount: 5000000,
      raised_amount: 3200000,
      investors_count: 12,
      round_status: 'open',
      timeline: [
        { date: '2024-01-15', event: 'Round opened', amount: 0 },
        { date: '2024-02-01', event: 'First close', amount: 2000000, investor: 'Vertex Ventures' },
        { date: '2024-03-15', event: 'Second close', amount: 1200000, investor: 'Healthcare Fund LP' }
      ]
    },
    team: [
      { name: 'Sarah Chen', role: 'CEO & Co-founder', linkedin: 'linkedin.com/in/sarahchen' },
      { name: 'Dr. Michael Rodriguez', role: 'CTO & Co-founder', linkedin: 'linkedin.com/in/mrodriguez' },
      { name: 'Emily Zhang', role: 'VP of Product', linkedin: 'linkedin.com/in/emilyzhang' }
    ],
    tags: ['AI', 'Healthcare', 'B2B', 'SaaS'],
    last_updated: '2024-03-20'
  },
  {
    id: '2',
    name: 'EcoLogistics',
    description: 'Sustainable last-mile delivery platform using electric vehicles and route optimization to reduce carbon emissions by 80%.',
    industry: 'CleanTech',
    stage: 'Seed',
    location: 'Austin, TX',
    founded: 2022,
    employees: '10-25',
    website: 'https://ecologistics.co',
    logo: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=150&h=150&fit=crop',
    metrics: {
      revenue: '$450K ARR',
      growth_rate: '25% MoM',
      burn_rate: '$85K/month',
      runway: '14 months',
      customers: 23
    },
    milestones: [
      {
        id: '3',
        title: 'Fleet Expansion',
        description: 'Deploy 50 electric delivery vehicles',
        date: '2024-05-01',
        status: 'planned',
        type: 'business'
      },
      {
        id: '4',
        title: 'Series A Preparation',
        description: 'Prepare for Series A fundraising',
        date: '2024-07-01',
        status: 'planned',
        type: 'funding'
      }
    ],
    funding_progress: {
      current_round: 'Seed Extension',
      target_amount: 2500000,
      raised_amount: 1800000,
      investors_count: 8,
      round_status: 'closing_soon',
      timeline: [
        { date: '2024-01-01', event: 'Round opened', amount: 0 },
        { date: '2024-02-15', event: 'Lead investor', amount: 1000000, investor: 'GreenTech Ventures' },
        { date: '2024-03-01', event: 'Follow-on funding', amount: 800000, investor: 'Climate Fund' }
      ]
    },
    team: [
      { name: 'Marcus Johnson', role: 'CEO & Founder', linkedin: 'linkedin.com/in/marcusjohnson' },
      { name: 'Ana Gutierrez', role: 'CTO', linkedin: 'linkedin.com/in/anagutierrez' },
      { name: 'David Kim', role: 'VP of Operations', linkedin: 'linkedin.com/in/davidkim' }
    ],
    tags: ['CleanTech', 'Logistics', 'Electric Vehicles', 'Sustainability'],
    last_updated: '2024-03-18'
  },
  {
    id: '3',
    name: 'FinanceAI Pro',
    description: 'Advanced AI-driven financial planning and investment advisory platform for wealth management firms and high-net-worth individuals.',
    industry: 'FinTech',
    stage: 'Series B',
    location: 'New York, NY',
    founded: 2020,
    employees: '100-250',
    website: 'https://financeaipro.com',
    logo: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=150&h=150&fit=crop',
    metrics: {
      revenue: '$12.5M ARR',
      growth_rate: '8% MoM',
      burn_rate: '$750K/month',
      runway: '24 months',
      customers: 156
    },
    milestones: [
      {
        id: '5',
        title: 'International Expansion',
        description: 'Launch in European markets',
        date: '2024-06-01',
        status: 'in_progress',
        type: 'business'
      },
      {
        id: '6',
        title: 'Series C Preparation',
        description: 'Prepare for Series C fundraising',
        date: '2024-10-01',
        status: 'planned',
        type: 'funding'
      }
    ],
    funding_progress: {
      current_round: 'Series B',
      target_amount: 25000000,
      raised_amount: 25000000,
      investors_count: 15,
      round_status: 'closed',
      timeline: [
        { date: '2023-08-01', event: 'Round opened', amount: 0 },
        { date: '2023-09-15', event: 'Series B close', amount: 25000000, investor: 'Sequoia Capital' }
      ]
    },
    team: [
      { name: 'Jennifer Liu', role: 'CEO & Co-founder', linkedin: 'linkedin.com/in/jenniferliu' },
      { name: 'Robert Smith', role: 'CTO & Co-founder', linkedin: 'linkedin.com/in/robertsmith' },
      { name: 'Maria Santos', role: 'VP of Sales', linkedin: 'linkedin.com/in/mariasantos' }
    ],
    tags: ['FinTech', 'AI', 'Wealth Management', 'B2B'],
    last_updated: '2024-03-19'
  }
];

export const mockInvestments: Investment[] = [
  {
    id: '1',
    startup_id: '1',
    startup_name: 'HealthFlow AI',
    amount: 50000,
    date: '2024-02-01',
    status: 'active',
    roi: 1.8,
    equity_percentage: 0.5,
    notes: 'Impressed by the team and market traction'
  },
  {
    id: '2',
    startup_id: '2',
    startup_name: 'EcoLogistics',
    amount: 25000,
    date: '2024-02-15',
    status: 'active',
    roi: 1.2,
    equity_percentage: 0.8,
    notes: 'Strong sustainability focus and growing market'
  },
  {
    id: '3',
    startup_id: '3',
    startup_name: 'FinanceAI Pro',
    amount: 100000,
    date: '2023-09-15',
    status: 'active',
    roi: 3.2,
    equity_percentage: 0.3,
    notes: 'Excellent Series B performance'
  }
];