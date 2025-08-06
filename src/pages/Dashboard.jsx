import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { TrendingUp, Users, DollarSign, Target } from 'lucide-react';
import SubscriptionModal from '../components/SubscriptionModal';

const Dashboard = () => {
  const { user } = useUser();
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [stats, setStats] = useState({
    totalStartups: 147,
    activeInvestments: user?.role === 'investor' ? 8 : 0,
    totalFunding: user?.role === 'investor' ? 250000 : 125000,
    avgROI: user?.role === 'investor' ? 23.5 : null
  });

  const recentActivity = [
    {
      id: 1,
      type: 'investment',
      description: 'New investment in TechFlow AI',
      amount: '$25,000',
      date: '2 hours ago',
      status: 'completed'
    },
    {
      id: 2,
      type: 'milestone',
      description: 'DataVis reached Series A milestone',
      date: '1 day ago',
      status: 'active'
    },
    {
      id: 3,
      type: 'match',
      description: 'New startup match: GreenTech Solutions',
      date: '2 days ago',
      status: 'pending'
    }
  ];

  const topStartups = [
    {
      id: 1,
      name: 'TechFlow AI',
      industry: 'Artificial Intelligence',
      funding_progress: 75,
      current_valuation: '$2.5M',
      roi: '+34%'
    },
    {
      id: 2,
      name: 'DataVis Analytics',
      industry: 'Data Science',
      funding_progress: 60,
      current_valuation: '$1.8M',
      roi: '+28%'
    },
    {
      id: 3,
      name: 'GreenTech Solutions',
      industry: 'CleanTech',
      funding_progress: 45,
      current_valuation: '$3.2M',
      roi: '+15%'
    }
  ];

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl">Please log in to access the dashboard.</div>
      </div>
    );
  }

  return (
    <div className="container py-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Welcome back, {user.name}!</h1>
          <p className="text-gray-600">
            {user.role === 'investor' 
              ? 'Manage your portfolio and discover new opportunities' 
              : 'Track your startup\'s progress and connect with investors'
            }
          </p>
        </div>
        <button 
          onClick={() => setShowUpgrade(true)}
          className="btn btn-primary"
        >
          Upgrade to Pro
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-2 mb-8">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Users className="text-blue-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{stats.totalStartups}</h3>
              <p className="text-gray-600">Total Startups</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{stats.activeInvestments}</h3>
              <p className="text-gray-600">
                {user.role === 'investor' ? 'Active Investments' : 'Active Connections'}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-purple-100 rounded-lg">
              <DollarSign className="text-purple-600" size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-bold">${stats.totalFunding.toLocaleString()}</h3>
              <p className="text-gray-600">
                {user.role === 'investor' ? 'Total Invested' : 'Total Raised'}
              </p>
            </div>
          </div>
        </div>

        {user.role === 'investor' && (
          <div className="card">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <Target className="text-yellow-600" size={24} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">{stats.avgROI}%</h3>
                <p className="text-gray-600">Average ROI</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex justify-between items-start p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium">{activity.description}</p>
                  <p className="text-sm text-gray-600">{activity.date}</p>
                </div>
                {activity.amount && (
                  <span className="text-green-600 font-bold">{activity.amount}</span>
                )}
                <span className={`status-badge ${
                  activity.status === 'completed' ? 'status-active' : 
                  activity.status === 'active' ? 'status-funding' : 'status-completed'
                }`}>
                  {activity.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Startups */}
        <div className="card">
          <h2 className="text-xl font-bold mb-4">
            {user.role === 'investor' ? 'Portfolio Performance' : 'Recommended Matches'}
          </h2>
          <div className="space-y-4">
            {topStartups.map((startup) => (
              <div key={startup.id} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">{startup.name}</h3>
                    <p className="text-sm text-gray-600">{startup.industry}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{startup.current_valuation}</p>
                    {user.role === 'investor' && (
                      <p className="text-green-600 text-sm">{startup.roi}</p>
                    )}
                  </div>
                </div>
                <div>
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {showUpgrade && (
        <SubscriptionModal onClose={() => setShowUpgrade(false)} />
      )}
    </div>
  );
};

export default Dashboard;