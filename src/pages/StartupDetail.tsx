import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockStartups } from '../data/mockData';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  MapPin, Users, TrendingUp, ExternalLink, Calendar, 
  Target, DollarSign, Award, ArrowLeft, Mail, MessageCircle,
  CheckCircle, Clock, AlertCircle, CreditCard 
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const StartupDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();
  
  const startup = mockStartups.find(s => s.id === id);

  if (!startup) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Startup Not Found</h1>
          <Link to="/startups" className="btn-primary">
            Back to Startups
          </Link>
        </div>
      </div>
    );
  }

  const handleInvestment = async () => {
    try {
      await createSession('$25000');
      setPaid(true);
    } catch (error) {
      console.error('Investment failed:', error);
    }
  };

  // Mock data for charts
  const revenueData = [
    { month: 'Jan', revenue: 120000 },
    { month: 'Feb', revenue: 150000 },
    { month: 'Mar', revenue: 180000 },
    { month: 'Apr', revenue: 210000 },
    { month: 'May', revenue: 240000 },
    { month: 'Jun', revenue: 280000 }
  ];

  const fundingData = startup.funding_progress.timeline.map((event, index) => ({
    date: event.date,
    amount: event.amount || 0,
    cumulative: startup.funding_progress.timeline
      .slice(0, index + 1)
      .reduce((sum, e) => sum + (e.amount || 0), 0)
  }));

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-5 w-5 text-success-500" />;
      case 'in_progress': return <Clock className="h-5 w-5 text-warning-500" />;
      case 'planned': return <AlertCircle className="h-5 w-5 text-gray-400" />;
      default: return null;
    }
  };

  const getProgressPercentage = () => {
    return (startup.funding_progress.raised_amount / startup.funding_progress.target_amount) * 100;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Back Button */}
      <Link to="/startups" className="flex items-center text-primary-600 hover:text-primary-700 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Startups
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div className="card">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center space-x-4">
                <img 
                  src={startup.logo} 
                  alt={`${startup.name} logo`}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{startup.name}</h1>
                  <div className="flex items-center text-gray-600 mt-1">
                    <MapPin className="h-4 w-4 mr-1" />
                    {startup.location} • Founded {startup.founded}
                  </div>
                  <div className="flex items-center space-x-4 mt-2">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                      {startup.industry}
                    </span>
                    <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {startup.stage}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <a 
                  href={startup.website} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <ExternalLink className="h-5 w-5" />
                </a>
              </div>
            </div>

            <p className="text-lg text-gray-700">{startup.description}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mt-4">
              {startup.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Key Metrics</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Annual Revenue</div>
                <div className="text-2xl font-bold text-gray-900">{startup.metrics.revenue}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Growth Rate</div>
                <div className="text-2xl font-bold text-success-600 flex items-center">
                  <TrendingUp className="h-5 w-5 mr-1" />
                  {startup.metrics.growth_rate}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Team Size</div>
                <div className="text-2xl font-bold text-gray-900 flex items-center">
                  <Users className="h-5 w-5 mr-1" />
                  {startup.employees}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Customers</div>
                <div className="text-2xl font-bold text-gray-900">{startup.metrics.customers}</div>
              </div>
            </div>
          </div>

          {/* Premium Content Paywall */}
          {!paid ? (
            <div className="card bg-gradient-to-br from-primary-50 to-primary-100 border-primary-200">
              <div className="text-center">
                <div className="text-primary-600 mb-4">
                  <Award className="h-12 w-12 mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Unlock Premium Analytics
                </h3>
                <p className="text-gray-600 mb-6">
                  Get access to detailed financial projections, competitive analysis, and investment recommendations
                </p>
                <button 
                  onClick={handleInvestment}
                  className="btn-primary flex items-center justify-center mx-auto"
                >
                  <CreditCard className="mr-2 h-4 w-4" />
                  Pay $25,000 with Crypto to Invest
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Revenue Chart */}
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Revenue Growth</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
                    <Line type="monotone" dataKey="revenue" stroke="#3b82f6" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Funding Timeline */}
              <div className="card">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Funding Timeline</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={fundingData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Funding']} />
                    <Bar dataKey="cumulative" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}

          {/* Team */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {startup.team.map((member, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-gray-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{member.name}</h3>
                    <p className="text-gray-600">{member.role}</p>
                    {member.linkedin && (
                      <a 
                        href={`https://${member.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-700 text-sm"
                      >
                        LinkedIn Profile
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div className="card">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Milestones</h2>
            <div className="space-y-4">
              {startup.milestones.map((milestone) => (
                <div key={milestone.id} className="flex items-start space-x-4 p-4 border border-gray-200 rounded-lg">
                  <div className="flex-shrink-0 mt-1">
                    {getStatusIcon(milestone.status)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">{milestone.title}</h3>
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {new Date(milestone.date).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-gray-700 mt-1">{milestone.description}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm">
                      {milestone.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Funding Progress */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {startup.funding_progress.current_round}
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Progress</span>
                  <span className="text-sm text-gray-600">
                    {Math.round(getProgressPercentage())}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-primary-600 h-3 rounded-full transition-all"
                    style={{ width: `${Math.min(getProgressPercentage(), 100)}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Raised</span>
                  <div className="font-semibold text-gray-900">
                    ${(startup.funding_progress.raised_amount / 1000000).toFixed(1)}M
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Target</span>
                  <div className="font-semibold text-gray-900">
                    ${(startup.funding_progress.target_amount / 1000000).toFixed(1)}M
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Investors</span>
                  <div className="font-semibold text-gray-900">
                    {startup.funding_progress.investors_count}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Status</span>
                  <div className="font-semibold text-gray-900 capitalize">
                    {startup.funding_progress.round_status.replace('_', ' ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Financial Metrics */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Health</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Burn Rate</span>
                <span className="font-semibold text-gray-900">{startup.metrics.burn_rate}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Runway</span>
                <span className="font-semibold text-gray-900">{startup.metrics.runway}</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Get in Touch</h3>
            <div className="space-y-3">
              <button className="w-full btn-primary flex items-center justify-center">
                <Mail className="h-4 w-4 mr-2" />
                Contact Team
              </button>
              <button className="w-full btn-secondary flex items-center justify-center">
                <MessageCircle className="h-4 w-4 mr-2" />
                Schedule Call
              </button>
            </div>
          </div>

          {/* Investment Action */}
          {paid && (
            <div className="card bg-success-50 border-success-200">
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-success-600 mx-auto mb-2" />
                <h3 className="font-semibold text-success-800 mb-1">Investment Complete</h3>
                <p className="text-success-700 text-sm">
                  You've successfully invested $25,000 in {startup.name}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StartupDetail;