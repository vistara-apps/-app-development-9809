import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { mockStartups, mockInvestments } from '../data/mockData';
import { 
  TrendingUp, Users, Target, Star, ArrowRight, 
  Calendar, Bell, DollarSign, Briefcase,
  Award, Activity, MessageCircle
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useUser();

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Please log in</h1>
          <Link to="/onboarding" className="btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    );
  }

  // Get recommended startups based on user criteria
  const getRecommendedStartups = () => {
    if (user.role !== 'investor' || !user.investment_criteria) {
      return mockStartups.slice(0, 3);
    }
    
    return mockStartups
      .filter(startup => 
        user.investment_criteria!.industries.includes(startup.industry) ||
        user.investment_criteria!.stages.includes(startup.stage)
      )
      .slice(0, 3);
  };

  const recommendedStartups = getRecommendedStartups();
  
  // Calculate portfolio stats for investors
  const getPortfolioStats = () => {
    if (user.role !== 'investor') return null;
    
    const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
    const currentValue = mockInvestments.reduce((sum, inv) => sum + (inv.amount * inv.roi), 0);
    const activeInvestments = mockInvestments.filter(inv => inv.status === 'active').length;
    
    return { totalInvested, currentValue, activeInvestments, gain: currentValue - totalInvested };
  };

  const portfolioStats = getPortfolioStats();

  const recentActivity = [
    {
      id: 1,
      type: 'milestone',
      title: 'HealthFlow AI completed Series A milestone',
      time: '2 hours ago',
      icon: <Award className="h-5 w-5 text-success-500" />
    },
    {
      id: 2,
      type: 'funding',
      title: 'EcoLogistics raised additional $800K',
      time: '1 day ago',
      icon: <DollarSign className="h-5 w-5 text-primary-500" />
    },
    {
      id: 3,
      type: 'message',
      title: 'New message from FinanceAI Pro team',
      time: '2 days ago',
      icon: <MessageCircle className="h-5 w-5 text-blue-500" />
    },
    {
      id: 4,
      type: 'update',
      title: 'Weekly market report available',
      time: '3 days ago',
      icon: <Activity className="h-5 w-5 text-gray-500" />
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {user.name}!
        </h1>
        <p className="text-gray-600 mt-1">
          {user.role === 'investor' 
            ? "Here's what's happening with your investments" 
            : "Manage your startup profile and funding progress"
          }
        </p>
      </div>

      {/* Stats Cards */}
      {user.role === 'investor' && portfolioStats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Invested</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${portfolioStats.totalInvested.toLocaleString()}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-primary-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Portfolio Value</p>
                <p className="text-2xl font-bold text-gray-900">
                  ${Math.round(portfolioStats.currentValue).toLocaleString()}
                </p>
              </div>
              <Target className="h-8 w-8 text-success-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Active Investments</p>
                <p className="text-2xl font-bold text-gray-900">{portfolioStats.activeInvestments}</p>
              </div>
              <Briefcase className="h-8 w-8 text-blue-600" />
            </div>
          </div>
          
          <div className="card">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Gain</p>
                <p className={`text-2xl font-bold ${portfolioStats.gain >= 0 ? 'text-success-600' : 'text-red-600'}`}>
                  {portfolioStats.gain >= 0 ? '+' : ''}${Math.round(portfolioStats.gain).toLocaleString()}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-success-600" />
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Recommended Startups */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {user.role === 'investor' ? 'Recommended for You' : 'Featured Startups'}
              </h2>
              <Link to="/startups" className="text-primary-600 hover:text-primary-700 flex items-center">
                View All <ArrowRight className="h-4 w-4 ml-1" />
              </Link>
            </div>
            
            <div className="space-y-4">
              {recommendedStartups.map((startup) => (
                <div key={startup.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <img 
                        src={startup.logo} 
                        alt={startup.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{startup.name}</h3>
                        <p className="text-sm text-gray-600">{startup.industry} • {startup.stage}</p>
                        <p className="text-sm text-gray-700 mt-1 line-clamp-1">{startup.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-gray-600">Revenue</div>
                      <div className="font-semibold text-gray-900">{startup.metrics.revenue}</div>
                      <div className="text-sm text-success-600 flex items-center mt-1">
                        <TrendingUp className="h-3 w-3 mr-1" />
                        {startup.metrics.growth_rate}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex justify-between items-center">
                    <div className="flex space-x-2">
                      {startup.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link to={`/startups/${startup.id}`} className="btn-primary text-sm">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {user.role === 'investor' ? (
                <>
                  <Link to="/startups" className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors">
                    <Users className="h-6 w-6 text-primary-600 mb-2" />
                    <h3 className="font-medium text-gray-900">Discover Startups</h3>
                    <p className="text-sm text-gray-600">Browse and filter startup opportunities</p>
                  </Link>
                  <Link to="/portfolio" className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors">
                    <Briefcase className="h-6 w-6 text-primary-600 mb-2" />
                    <h3 className="font-medium text-gray-900">Portfolio</h3>
                    <p className="text-sm text-gray-600">Track your investment performance</p>
                  </Link>
                </>
              ) : (
                <>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                    <Target className="h-6 w-6 text-primary-600 mb-2" />
                    <h3 className="font-medium text-gray-900">Update Profile</h3>
                    <p className="text-sm text-gray-600">Keep your startup information current</p>
                  </div>
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:bg-primary-50 transition-colors cursor-pointer">
                    <DollarSign className="h-6 w-6 text-primary-600 mb-2" />
                    <h3 className="font-medium text-gray-900">Funding Updates</h3>
                    <p className="text-sm text-gray-600">Share progress with investors</p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Recent Activity */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
              <Bell className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    {activity.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">{activity.title}</p>
                    <p className="text-xs text-gray-600">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-4 text-primary-600 hover:text-primary-700 text-sm font-medium">
              View All Activity
            </button>
          </div>

          {/* Investment Criteria (for investors) */}
          {user.role === 'investor' && user.investment_criteria && (
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Investment Preferences</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-sm text-gray-600">Industries</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {user.investment_criteria.industries.slice(0, 3).map((industry) => (
                      <span key={industry} className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
                        {industry}
                      </span>
                    ))}
                    {user.investment_criteria.industries.length > 3 && (
                      <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs">
                        +{user.investment_criteria.industries.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Investment Range</span>
                  <p className="text-sm text-gray-900 mt-1">
                    ${user.investment_criteria.min_amount.toLocaleString()} - ${user.investment_criteria.max_amount.toLocaleString()}
                  </p>
                </div>
                <div>
                  <span className="text-sm text-gray-600">Preferred Stages</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {user.investment_criteria.stages.map((stage) => (
                      <span key={stage} className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                        {stage}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <button className="w-full mt-4 text-primary-600 hover:text-primary-700 text-sm font-medium">
                Update Preferences
              </button>
            </div>
          )}

          {/* Subscription Status */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription</h3>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-600">Current Plan</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                user.subscription_tier === 'premium' ? 'bg-primary-100 text-primary-700' :
                user.subscription_tier === 'basic' ? 'bg-success-100 text-success-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {user.subscription_tier}
              </span>
            </div>
            {user.subscription_tier === 'free' && (
              <div className="text-sm text-gray-600 mb-4">
                Upgrade to access advanced features and unlimited AI matching.
              </div>
            )}
            <button className="w-full btn-primary text-sm">
              {user.subscription_tier === 'free' ? 'Upgrade Plan' : 'Manage Subscription'}
            </button>
          </div>

          {/* Calendar */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Upcoming</h3>
              <Calendar className="h-5 w-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              <div className="text-sm">
                <p className="font-medium text-gray-900">Investor Meeting</p>
                <p className="text-gray-600">Tomorrow, 2:00 PM</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Quarterly Review</p>
                <p className="text-gray-600">Friday, 10:00 AM</p>
              </div>
              <div className="text-sm">
                <p className="font-medium text-gray-900">Demo Day</p>
                <p className="text-gray-600">Next Monday</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;