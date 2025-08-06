import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useUser } from '../contexts/UserContext';
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart, 
  Calendar,
  ExternalLink,
  BarChart3
} from 'lucide-react';

const PortfolioPage = () => {
  const { user } = useUser();
  const { getUserInvestments, getStartupById } = useData();
  const [selectedTimeframe, setSelectedTimeframe] = useState('all');

  const investments = user ? getUserInvestments(user.id) : [];

  const portfolioStats = useMemo(() => {
    if (investments.length === 0) {
      return {
        totalInvested: 0,
        currentValue: 0,
        totalROI: 0,
        activeInvestments: 0
      };
    }

    const totalInvested = investments.reduce((sum, inv) => sum + inv.amount, 0);
    const currentValue = investments.reduce((sum, inv) => {
      const roi = inv.roi || 0;
      return sum + (inv.amount * (1 + roi / 100));
    }, 0);
    const totalROI = ((currentValue - totalInvested) / totalInvested) * 100;
    const activeInvestments = investments.filter(inv => inv.status === 'active').length;

    return {
      totalInvested,
      currentValue,
      totalROI,
      activeInvestments
    };
  }, [investments]);

  const investmentsByIndustry = useMemo(() => {
    const industries = {};
    investments.forEach(inv => {
      const startup = getStartupById(inv.startupId);
      if (startup) {
        industries[startup.industry] = (industries[startup.industry] || 0) + inv.amount;
      }
    });
    return Object.entries(industries).map(([industry, amount]) => ({
      industry,
      amount,
      percentage: (amount / portfolioStats.totalInvested) * 100
    }));
  }, [investments, portfolioStats.totalInvested, getStartupById]);

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Access Denied</h2>
          <p className="text-gray-600 mb-4">Please log in to view your portfolio.</p>
          <Link to="/onboarding" className="btn-primary">
            Get Started
          </Link>
        </div>
      </div>
    );
  }

  if (user.role !== 'investor') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Investor Only</h2>
          <p className="text-gray-600 mb-4">Portfolio management is only available for investors.</p>
          <Link to="/startups" className="btn-primary">
            Browse Startups
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Investment Portfolio</h1>
              <p className="text-gray-600">Track your startup investments and performance</p>
            </div>
            
            <div className="flex items-center space-x-4 mt-4 md:mt-0">
              <select
                value={selectedTimeframe}
                onChange={(e) => setSelectedTimeframe(e.target.value)}
                className="input-field min-w-32"
              >
                <option value="all">All Time</option>
                <option value="ytd">Year to Date</option>
                <option value="12m">Last 12 Months</option>
                <option value="6m">Last 6 Months</option>
              </select>
            </div>
          </div>
        </div>

        {investments.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <PieChart className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No investments yet</h3>
            <p className="text-gray-600 mb-4">Start building your portfolio by investing in startups</p>
            <Link to="/startups" className="btn-primary">
              Browse Startups
            </Link>
          </div>
        ) : (
          <>
            {/* Portfolio Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Invested</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${portfolioStats.totalInvested.toLocaleString()}
                    </p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Current Value</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ${portfolioStats.currentValue.toLocaleString()}
                    </p>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total ROI</p>
                    <p className={`text-2xl font-bold ${portfolioStats.totalROI >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {portfolioStats.totalROI >= 0 ? '+' : ''}{portfolioStats.totalROI.toFixed(1)}%
                    </p>
                  </div>
                  {portfolioStats.totalROI >= 0 ? (
                    <TrendingUp className="h-8 w-8 text-green-500" />
                  ) : (
                    <TrendingDown className="h-8 w-8 text-red-500" />
                  )}
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Active Investments</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {portfolioStats.activeInvestments}
                    </p>
                  </div>
                  <PieChart className="h-8 w-8 text-purple-500" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Investment List */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                  <div className="p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Your Investments</h2>
                  </div>
                  <div className="divide-y divide-gray-200">
                    {investments.map((investment) => {
                      const startup = getStartupById(investment.startupId);
                      if (!startup) return null;

                      const currentValue = investment.amount * (1 + (investment.roi || 0) / 100);
                      const roiValue = currentValue - investment.amount;

                      return (
                        <div key={investment.id} className="p-6 hover:bg-gray-50 transition-colors">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className="text-2xl">{startup.logo}</div>
                              <div>
                                <h3 className="font-semibold text-gray-900">{startup.name}</h3>
                                <p className="text-sm text-gray-500">{startup.industry}</p>
                              </div>
                            </div>
                            <Link
                              to={`/startups/${startup.id}`}
                              className="text-primary-600 hover:text-primary-700"
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Link>
                          </div>

                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-gray-500">Invested</p>
                              <p className="font-medium">${investment.amount.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">Current Value</p>
                              <p className="font-medium">${currentValue.toLocaleString()}</p>
                            </div>
                            <div>
                              <p className="text-gray-500">ROI</p>
                              <p className={`font-medium ${(investment.roi || 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {(investment.roi || 0) >= 0 ? '+' : ''}{(investment.roi || 0).toFixed(1)}%
                              </p>
                            </div>
                            <div>
                              <p className="text-gray-500">Date</p>
                              <p className="font-medium">
                                {new Date(investment.date).toLocaleDateString()}
                              </p>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                              investment.status === 'active' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-gray-100 text-gray-800'
                            }`}>
                              {investment.status}
                            </span>
                            <span className={`text-sm font-medium ${roiValue >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                              {roiValue >= 0 ? '+' : ''}${roiValue.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Industry Breakdown */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Industry Breakdown</h3>
                  <div className="space-y-3">
                    {investmentsByIndustry.map((item, index) => (
                      <div key={index} className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-gray-600">{item.industry}</span>
                            <span className="font-medium">{item.percentage.toFixed(1)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-primary-600 h-2 rounded-full"
                              style={{ width: `${item.percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                  <div className="space-y-3">
                    <Link
                      to="/startups"
                      className="block w-full btn-primary text-center"
                    >
                      Find New Investments
                    </Link>
                    <button className="w-full btn-secondary">
                      Export Portfolio Data
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PortfolioPage;