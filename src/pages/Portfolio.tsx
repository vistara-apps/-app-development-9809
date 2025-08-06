import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { mockInvestments, mockStartups } from '../data/mockData';
import { useUser } from '../contexts/UserContext';
import { 
  TrendingUp, TrendingDown, DollarSign, Target, 
  Calendar, ExternalLink, Filter, ArrowUpRight,
  PieChart, BarChart3
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Cell } from 'recharts';

const Portfolio: React.FC = () => {
  const { user } = useUser();
  const [selectedStatus, setSelectedStatus] = useState('all');
  
  if (!user || user.role !== 'investor') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-6">Portfolio access is only available for investors.</p>
          <Link to="/onboarding" className="btn-primary">
            Update Profile
          </Link>
        </div>
      </div>
    );
  }

  const filteredInvestments = selectedStatus === 'all' 
    ? mockInvestments 
    : mockInvestments.filter(inv => inv.status === selectedStatus);

  const totalInvested = mockInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const currentValue = mockInvestments.reduce((sum, inv) => sum + (inv.amount * inv.roi), 0);
  const totalGain = currentValue - totalInvested;
  const overallROI = ((currentValue - totalInvested) / totalInvested) * 100;

  // Mock portfolio performance data
  const performanceData = [
    { month: 'Jan', value: 150000 },
    { month: 'Feb', value: 165000 },
    { month: 'Mar', value: 180000 },
    { month: 'Apr', value: 172000 },
    { month: 'May', value: 195000 },
    { month: 'Jun', value: 216000 }
  ];

  // Portfolio allocation data
  const allocationData = mockInvestments.map(inv => ({
    name: inv.startup_name,
    value: inv.amount,
    roi: inv.roi
  }));

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success-600 bg-success-50';
      case 'exited': return 'text-primary-600 bg-primary-50';
      case 'written_off': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getROIColor = (roi: number) => {
    if (roi > 1) return 'text-success-600';
    if (roi < 1) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Investment Portfolio</h1>
        <p className="text-gray-600">Track your startup investments and performance</p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Invested</p>
              <p className="text-2xl font-bold text-gray-900">${totalInvested.toLocaleString()}</p>
            </div>
            <DollarSign className="h-8 w-8 text-primary-600" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Current Value</p>
              <p className="text-2xl font-bold text-gray-900">${Math.round(currentValue).toLocaleString()}</p>
            </div>
            <Target className="h-8 w-8 text-success-600" />
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Gain/Loss</p>
              <p className={`text-2xl font-bold ${totalGain >= 0 ? 'text-success-600' : 'text-red-600'}`}>
                {totalGain >= 0 ? '+' : ''}${Math.round(totalGain).toLocaleString()}
              </p>
            </div>
            {totalGain >= 0 ? 
              <TrendingUp className="h-8 w-8 text-success-600" /> : 
              <TrendingDown className="h-8 w-8 text-red-600" />
            }
          </div>
        </div>
        
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Overall ROI</p>
              <p className={`text-2xl font-bold ${overallROI >= 0 ? 'text-success-600' : 'text-red-600'}`}>
                {overallROI >= 0 ? '+' : ''}{overallROI.toFixed(1)}%
              </p>
            </div>
            <BarChart3 className="h-8 w-8 text-primary-600" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Portfolio Performance Chart */}
          <div className="card">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Portfolio Performance</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Portfolio Value']} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Investments Table */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Your Investments</h2>
              <select
                className="input w-auto"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">All Investments</option>
                <option value="active">Active</option>
                <option value="exited">Exited</option>
                <option value="written_off">Written Off</option>
              </select>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Startup</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Investment</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Current Value</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">ROI</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Equity</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Status</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Date</th>
                    <th className="text-left py-3 px-2 font-medium text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredInvestments.map((investment) => {
                    const startup = mockStartups.find(s => s.id === investment.startup_id);
                    const currentValue = investment.amount * investment.roi;
                    const gain = currentValue - investment.amount;
                    
                    return (
                      <tr key={investment.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-2">
                          <div className="flex items-center space-x-3">
                            {startup && (
                              <img 
                                src={startup.logo} 
                                alt={startup.name}
                                className="w-8 h-8 rounded object-cover"
                              />
                            )}
                            <div>
                              <div className="font-medium text-gray-900">{investment.startup_name}</div>
                              {startup && (
                                <div className="text-sm text-gray-600">{startup.industry}</div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="font-medium text-gray-900">${investment.amount.toLocaleString()}</div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="font-medium text-gray-900">${Math.round(currentValue).toLocaleString()}</div>
                          <div className={`text-sm ${gain >= 0 ? 'text-success-600' : 'text-red-600'}`}>
                            {gain >= 0 ? '+' : ''}${Math.round(gain).toLocaleString()}
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <div className={`font-medium ${getROIColor(investment.roi)}`}>
                            {((investment.roi - 1) * 100).toFixed(1)}%
                          </div>
                          <div className="text-sm text-gray-600">{investment.roi.toFixed(1)}x</div>
                        </td>
                        <td className="py-4 px-2">
                          <div className="font-medium text-gray-900">{investment.equity_percentage.toFixed(2)}%</div>
                        </td>
                        <td className="py-4 px-2">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(investment.status)}`}>
                            {investment.status.replace('_', ' ')}
                          </span>
                        </td>
                        <td className="py-4 px-2">
                          <div className="text-sm text-gray-600">
                            {new Date(investment.date).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-4 px-2">
                          <Link 
                            to={`/startups/${investment.startup_id}`}
                            className="text-primary-600 hover:text-primary-700"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Portfolio Allocation */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Allocation</h3>
            <ResponsiveContainer width="100%" height={200}>
              <RechartsPieChart>
                <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Investment']} />
                <RechartsPieChart data={allocationData}>
                  {allocationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </RechartsPieChart>
              </RechartsPieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {allocationData.map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded mr-2"
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    />
                    <span className="text-gray-700">{item.name}</span>
                  </div>
                  <span className="font-medium text-gray-900">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Active Investments</span>
                <span className="font-semibold text-gray-900">
                  {mockInvestments.filter(inv => inv.status === 'active').length}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Best Performer</span>
                <span className="font-semibold text-success-600">
                  {Math.max(...mockInvestments.map(inv => ((inv.roi - 1) * 100))).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Average ROI</span>
                <span className="font-semibold text-gray-900">
                  {(mockInvestments.reduce((sum, inv) => sum + ((inv.roi - 1) * 100), 0) / mockInvestments.length).toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Equity</span>
                <span className="font-semibold text-gray-900">
                  {mockInvestments.reduce((sum, inv) => sum + inv.equity_percentage, 0).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-success-500 rounded-full mt-2"></div>
                <div className="text-sm">
                  <p className="text-gray-900">HealthFlow AI milestone completed</p>
                  <p className="text-gray-600">2 days ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                <div className="text-sm">
                  <p className="text-gray-900">EcoLogistics funding update</p>
                  <p className="text-gray-600">5 days ago</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-warning-500 rounded-full mt-2"></div>
                <div className="text-sm">
                  <p className="text-gray-900">FinanceAI Pro quarterly report</p>
                  <p className="text-gray-600">1 week ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;