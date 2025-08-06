export const generateMockData = () => {
  const startups = [
    {
      id: '1',
      name: 'EcoTech Solutions',
      description: 'Revolutionizing waste management with AI-powered recycling systems',
      industry: 'CleanTech',
      stage: 'Series A',
      location: 'San Francisco, CA',
      foundedYear: 2021,
      metrics: {
        revenue: '$2.1M',
        growth: '+145%',
        employees: 25,
        customers: 150
      },
      milestones: [
        { title: 'Product Launch', date: '2022-03-15', completed: true },
        { title: 'First 100 Customers', date: '2022-08-20', completed: true },
        { title: 'Series A Funding', date: '2023-01-10', completed: true },
        { title: 'International Expansion', date: '2024-06-01', completed: false }
      ],
      fundingProgress: {
        currentRound: 'Series B',
        targetAmount: '$15M',
        raisedAmount: '$8.5M',
        progress: 57,
        deadline: '2024-08-15'
      },
      teamSize: 25,
      tags: ['AI', 'Sustainability', 'B2B'],
      logo: '🌱'
    },
    {
      id: '2',
      name: 'HealthFlow AI',
      description: 'AI-driven healthcare workflow optimization for hospitals',
      industry: 'HealthTech',
      stage: 'Seed',
      location: 'Boston, MA',
      foundedYear: 2022,
      metrics: {
        revenue: '$850K',
        growth: '+320%',
        employees: 12,
        customers: 45
      },
      milestones: [
        { title: 'MVP Development', date: '2022-09-01', completed: true },
        { title: 'First Hospital Partnership', date: '2023-02-15', completed: true },
        { title: 'Seed Funding', date: '2023-05-20', completed: true },
        { title: 'FDA Approval Process', date: '2024-03-01', completed: false }
      ],
      fundingProgress: {
        currentRound: 'Series A',
        targetAmount: '$8M',
        raisedAmount: '$3.2M',
        progress: 40,
        deadline: '2024-07-30'
      },
      teamSize: 12,
      tags: ['AI', 'Healthcare', 'SaaS'],
      logo: '🏥'
    },
    {
      id: '3',
      name: 'FinanceFlow',
      description: 'Automated financial planning and investment platform for SMEs',
      industry: 'FinTech',
      stage: 'Pre-Seed',
      location: 'New York, NY',
      foundedYear: 2023,
      metrics: {
        revenue: '$120K',
        growth: '+890%',
        employees: 8,
        customers: 200
      },
      milestones: [
        { title: 'Platform Beta Launch', date: '2023-06-01', completed: true },
        { title: 'First 50 Customers', date: '2023-09-15', completed: true },
        { title: 'Pre-Seed Funding', date: '2023-11-30', completed: true },
        { title: 'Banking Partnerships', date: '2024-04-01', completed: false }
      ],
      fundingProgress: {
        currentRound: 'Seed',
        targetAmount: '$3M',
        raisedAmount: '$750K',
        progress: 25,
        deadline: '2024-09-15'
      },
      teamSize: 8,
      tags: ['FinTech', 'SaaS', 'SME'],
      logo: '💰'
    },
    {
      id: '4',
      name: 'EduConnect',
      description: 'Virtual reality platform for immersive educational experiences',
      industry: 'EdTech',
      stage: 'Seed',
      location: 'Austin, TX',
      foundedYear: 2021,
      metrics: {
        revenue: '$1.8M',
        growth: '+230%',
        employees: 18,
        customers: 320
      },
      milestones: [
        { title: 'VR Platform Launch', date: '2022-01-20', completed: true },
        { title: '100 Schools Onboarded', date: '2022-12-01', completed: true },
        { title: 'Seed Funding Complete', date: '2023-03-15', completed: true },
        { title: 'Content Marketplace', date: '2024-05-01', completed: false }
      ],
      fundingProgress: {
        currentRound: 'Series A',
        targetAmount: '$12M',
        raisedAmount: '$7.8M',
        progress: 65,
        deadline: '2024-06-30'
      },
      teamSize: 18,
      tags: ['VR', 'Education', 'B2B'],
      logo: '🎓'
    }
  ];

  const investments = [
    {
      id: '1',
      userId: 'investor1',
      startupId: '1',
      amount: 50000,
      date: '2023-01-15T00:00:00Z',
      status: 'active',
      roi: 15.2
    },
    {
      id: '2',
      userId: 'investor1',
      startupId: '2',
      amount: 25000,
      date: '2023-05-22T00:00:00Z',
      status: 'active',
      roi: 8.7
    }
  ];

  return { startups, investments };
};