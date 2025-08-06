import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { Search, Filter, Heart, TrendingUp, MapPin, Calendar } from 'lucide-react';
import StartupProfile from '../components/StartupProfile';
import SubscriptionModal from '../components/SubscriptionModal';
import { generateStartupMatches } from '../services/aiService';

const Startups = () => {
  const { user } = useUser();
  const [startups, setStartups] = useState([]);
  const [filteredStartups, setFilteredStartups] = useState([]);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    industry: '',
    stage: '',
    funding_min: '',
    funding_max: '',
    location: ''
  });

  // Mock startup data
  const mockStartups = [
    {
      id: 1,
      name: 'TechFlow AI',
      description: 'AI-powered workflow automation for businesses',
      industry: 'Artificial Intelligence',
      stage: 'Series A',
      location: 'San Francisco, CA',
      founded: '2022',
      employees: '25-50',
      funding_goal: 2000000,
      funding_raised: 1500000,
      funding_progress: 75,
      valuation: 8000000,
      metrics: {
        revenue: 450000,
        growth_rate: 45,
        customers: 150
      },
      milestones: [
        { title: 'Product Launch', date: '2022-06-01', completed: true },
        { title: 'First 100 Customers', date: '2022-12-01', completed: true },
        { title: 'Series A Target', date: '2024-03-01', completed: false }
      ],
      team: [
        { name: 'Sarah Chen', role: 'CEO', background: 'Ex-Google PM' },
        { name: 'Mike Rodriguez', role: 'CTO', background: 'Ex-Meta Engineer' }
      ],
      interested: false
    },
    {
      id: 2,
      name: 'DataVis Analytics',
      description: 'Advanced data visualization platform for enterprises',
      industry: 'Data Science',
      stage: 'Seed',
      location: 'Austin, TX',
      founded: '2023',
      employees: '10-25',
      funding_goal: 1000000,
      funding_raised: 600000,
      funding_progress: 60,
      valuation: 4000000,
      metrics: {
        revenue: 180000,
        growth_rate: 65,
        customers: 45
      },
      milestones: [
        { title: 'MVP Launch', date: '2023-03-01', completed: true },
        { title: 'Enterprise Pilot', date: '2023-09-01', completed: true },
        { title: 'Seed Round Close', date: '2024-02-01', completed: false }
      ],
      team: [
        { name: 'David Park', role: 'CEO', background: 'Ex-Tableau' },
        { name: 'Lisa Wang', role: 'Head of Product', background: 'Ex-Palantir' }
      ],
      interested: true
    },
    {
      id: 3,
      name: 'GreenTech Solutions',
      description: 'Sustainable energy solutions for commercial buildings',
      industry: 'CleanTech',
      stage: 'Pre-Seed',
      location: 'Portland, OR',
      founded: '2023',
      employees: '5-10',
      funding_goal: 500000,
      funding_raised: 225000,
      funding_progress: 45,
      valuation: 2000000,
      metrics: {
        revenue: 75000,
        growth_rate: 85,
        customers: 12
      },
      milestones: [
        { title: 'Prototype Complete', date: '2023-06-01', completed: true },
        { title: 'First Commercial Install', date: '2023-10-01', completed: true },
        { title: 'Pre-Seed Close', date: '2024-01-01', completed: false }
      ],
      team: [
        { name: 'Alex Thompson', role: 'CEO', background: 'Clean Energy Expert' },
        { name: 'Maria Santos', role: 'CTO', background: 'MIT Engineering' }
      ],
      interested: false
    },
    {
      id: 4,
      name: 'HealthTrack Pro',
      description: 'Remote patient monitoring and analytics platform',
      industry: 'Healthcare',
      stage: 'Series A',
      location: 'Boston, MA',
      founded: '2021',
      employees: '50-100',
      funding_goal: 5000000,
      funding_raised: 3500000,
      funding_progress: 70,
      valuation: 15000000,
      metrics: {
        revenue: 850000,
        growth_rate: 35,
        customers: 285
      },
      milestones: [
        { title: 'FDA Approval', date: '2022-03-01', completed: true },
        { title: '1000 Patients', date: '2023-06-01', completed: true },
        { title: 'Series A Close', date: '2024-04-01', completed: false }
      ],
      team: [
        { name: 'Dr. Jennifer Lee', role: 'CEO', background: 'Johns Hopkins MD' },
        { name: 'Robert Kim', role: 'CTO', background: 'Ex-Epic Systems' }
      ],
      interested: false
    }
  ];

  useEffect(() => {
    setStartups(mockStartups);
    setFilteredStartups(mockStartups);
  }, []);

  useEffect(() => {
    let filtered = startups.filter(startup => {
      return (
        startup.name.toLowerCase().includes(filters.search.toLowerCase()) ||
        startup.description.toLowerCase().includes(filters.search.toLowerCase())
      ) &&
      (filters.industry === '' || startup.industry === filters.industry) &&
      (filters.stage === '' || startup.stage === filters.stage) &&
      (filters.location === '' || startup.location.toLowerCase().includes(filters.location.toLowerCase()))
    });

    setFilteredStartups(filtered);
  }, [filters, startups]);

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  const toggleInterested = (startupId) => {
    setStartups(prev => prev.map(startup => 
      startup.id === startupId 
        ? { ...startup, interested: !startup.interested }
        : startup
    ));
  };

  const handleGetMatches = async () => {
    if (!user?.investment_criteria) {
      setShowUpgrade(true);
      return;
    }

    setLoading(true);
    try {
      const matches = await generateStartupMatches(user.investment_criteria);
      // In a real app, you would update the startups list with AI matches
      console.log('AI Matches:', matches);
    } catch (error) {
      console.error('Error getting matches:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Discover Startups</h1>
          <p className="text-gray-600">Find your next investment opportunity</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={handleGetMatches}
            disabled={loading}
            className="btn btn-primary"
          >
            {loading ? 'Getting Matches...' : 'Get AI Matches'}
          </button>
          <button 
            onClick={() => setShowUpgrade(true)}
            className="btn btn-outline"
          >
            Upgrade Plan
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="filter-bar">
        <div className="grid grid-2 gap-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 text-gray-400" size={20} />
              <input
                type="text"
                name="search"
                placeholder="Search startups..."
                value={filters.search}
                onChange={handleFilterChange}
                className="pl-10 w-full p-2 border border-gray-300 rounded-lg"
              />
            </div>
            <select
              name="industry"
              value={filters.industry}
              onChange={handleFilterChange}
              className="p-2 border border-gray-300 rounded-lg"
            >
              <option value="">All Industries</option>
              <option value="Artificial Intelligence">AI</option>
              <option value="Data Science">Data Science</option>
              <option value="CleanTech">CleanTech</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Fintech">Fintech</option>
            </select>
          </div>
          <div className="flex gap-4">
            <select
              name="stage"
              value={filters.stage}
              onChange={handleFilterChange}
              className="p-2 border border-gray-300 rounded-lg"
            >
              <option value="">All Stages</option>
              <option value="Pre-Seed">Pre-Seed</option>
              <option value="Seed">Seed</option>
              <option value="Series A">Series A</option>
              <option value="Series B">Series B</option>
            </select>
            <input
              type="text"
              name="location"
              placeholder="Location..."
              value={filters.location}
              onChange={handleFilterChange}
              className="p-2 border border-gray-300 rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Startups Grid */}
      <div className="grid grid-2 gap-6">
        {filteredStartups.map((startup) => (
          <div key={startup.id} className="card">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold">{startup.name}</h3>
                <p className="text-gray-600">{startup.industry}</p>
              </div>
              <button
                onClick={() => toggleInterested(startup.id)}
                className={`p-2 rounded-full ${
                  startup.interested 
                    ? 'bg-red-100 text-red-600' 
                    : 'bg-gray-100 text-gray-400 hover:bg-red-100 hover:text-red-600'
                }`}
              >
                <Heart size={20} fill={startup.interested ? 'currentColor' : 'none'} />
              </button>
            </div>

            <p className="text-gray-700 mb-4">{startup.description}</p>

            <div className="grid grid-2 gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-gray-400" />
                {startup.location}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} className="text-gray-400" />
                Founded {startup.founded}
              </div>
              <div className="flex items-center gap-2 text-sm">
                <TrendingUp size={16} className="text-gray-400" />
                {startup.stage}
              </div>
              <div className="text-sm">
                <span className="font-medium">{startup.employees}</span> employees
              </div>
            </div>

            <div className="mb-4">
              <div className="flex justify-between text-sm mb-1">
                <span>Funding Progress</span>
                <span>{startup.funding_progress}%</span>
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${startup.funding_progress}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-sm mt-1 text-gray-600">
                <span>${(startup.funding_raised / 1000000).toFixed(1)}M raised</span>
                <span>${(startup.funding_goal / 1000000).toFixed(1)}M goal</span>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-gray-600">Valuation</p>
                <p className="font-bold">${(startup.valuation / 1000000).toFixed(1)}M</p>
              </div>
              <button
                onClick={() => setSelectedStartup(startup)}
                className="btn btn-primary"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredStartups.length === 0 && (
        <div className="text-center py-12">
          <Filter size={48} className="mx-auto text-gray-400 mb-4" />
          <h3 className="text-xl font-bold mb-2">No startups found</h3>
          <p className="text-gray-600">Try adjusting your filters or search terms.</p>
        </div>
      )}

      {/* Startup Profile Modal */}
      {selectedStartup && (
        <StartupProfile 
          startup={selectedStartup} 
          onClose={() => setSelectedStartup(null)}
          onInterest={() => toggleInterested(selectedStartup.id)}
        />
      )}

      {/* Subscription Modal */}
      {showUpgrade && (
        <SubscriptionModal onClose={() => setShowUpgrade(false)} />
      )}
    </div>
  );
};

export default Startups;