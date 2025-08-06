import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useUser } from '../contexts/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { 
  ArrowLeft, 
  MapPin, 
  Users, 
  TrendingUp, 
  Calendar,
  CheckCircle,
  Circle,
  ExternalLink,
  DollarSign
} from 'lucide-react';

const StartupDetailPage = () => {
  const { id } = useParams();
  const { getStartupById, addInvestment } = useData();
  const { user } = useUser();
  const { createSession } = usePaymentContext();
  const [investmentAmount, setInvestmentAmount] = useState('');
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [paid, setPaid] = useState(false);

  const startup = getStartupById(id);

  if (!startup) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Startup not found</h2>
          <p className="text-gray-600 mb-4">The startup you're looking for doesn't exist.</p>
          <Link to="/startups" className="btn-primary">
            Back to Startups
          </Link>
        </div>
      </div>
    );
  }

  const handleInvest = async () => {
    if (!user) {
      alert('Please log in to invest');
      return;
    }

    if (user.role !== 'investor') {
      alert('Only investors can make investments');
      return;
    }

    if (!investmentAmount || investmentAmount <= 0) {
      alert('Please enter a valid investment amount');
      return;
    }

    try {
      // Process payment
      await createSession(`$${investmentAmount}`);
      setPaid(true);

      // Add investment record
      addInvestment({
        userId: user.id,
        startupId: startup.id,
        amount: parseFloat(investmentAmount)
      });

      setShowInvestModal(false);
      setInvestmentAmount('');
      alert('Investment successful!');
    } catch (error) {
      console.error('Investment failed:', error);
      alert('Investment failed. Please try again.');
    }
  };

  const completedMilestones = startup.milestones.filter(m => m.completed).length;
  const totalMilestones = startup.milestones.length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/startups"
            className="inline-flex items-center text-primary-600 hover:text-primary-700 mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Startups
          </Link>

          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
              <div className="flex items-start space-x-4 mb-6 lg:mb-0">
                <div className="text-4xl">{startup.logo}</div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{startup.name}</h1>
                  <p className="text-lg text-gray-600 mb-4">{startup.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1" />
                      {startup.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-1" />
                      Founded {startup.foundedYear}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-1" />
                      {startup.teamSize} employees
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800">
                  {startup.stage}
                </span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                  {startup.industry}
                </span>
                {user?.role === 'investor' && (
                  <button
                    onClick={() => setShowInvestModal(true)}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <DollarSign className="h-4 w-4" />
                    <span>Invest</span>
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-6">
              {startup.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-gray-100 text-gray-800"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Metrics */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Key Metrics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{startup.metrics.revenue}</div>
                  <div className="text-sm text-gray-500">Annual Revenue</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{startup.metrics.growth}</div>
                  <div className="text-sm text-gray-500">Growth Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{startup.metrics.employees}</div>
                  <div className="text-sm text-gray-500">Employees</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">{startup.metrics.customers}</div>
                  <div className="text-sm text-gray-500">Customers</div>
                </div>
              </div>
            </div>

            {/* Milestones */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Milestones</h2>
                <span className="text-sm text-gray-500">
                  {completedMilestones} of {totalMilestones} completed
                </span>
              </div>
              
              <div className="space-y-4">
                {startup.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    {milestone.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <Circle className="h-5 w-5 text-gray-300 mt-0.5 flex-shrink-0" />
                    )}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h3 className={`font-medium ${milestone.completed ? 'text-gray-900' : 'text-gray-600'}`}>
                          {milestone.title}
                        </h3>
                        <span className="text-sm text-gray-500">
                          {new Date(milestone.date).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Funding Progress */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                {startup.fundingProgress.currentRound} Funding
              </h3>
              
              <div className="mb-4">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Progress</span>
                  <span className="font-medium">{startup.fundingProgress.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-primary-600 h-3 rounded-full transition-all duration-300"
                    style={{ width: `${startup.fundingProgress.progress}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Raised:</span>
                  <span className="font-medium">{startup.fundingProgress.raisedAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Target:</span>
                  <span className="font-medium">{startup.fundingProgress.targetAmount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Deadline:</span>
                  <span className="font-medium">
                    {new Date(startup.fundingProgress.deadline).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Industry:</span>
                  <span className="font-medium">{startup.industry}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Stage:</span>
                  <span className="font-medium">{startup.stage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Founded:</span>
                  <span className="font-medium">{startup.foundedYear}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{startup.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Investment Modal */}
        {showInvestModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-md w-full">
              <h3 className="text-xl font-semibold mb-4">Invest in {startup.name}</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Investment Amount (USD)
                </label>
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => setInvestmentAmount(e.target.value)}
                  className="input-field"
                  placeholder="Enter amount"
                  min="1"
                />
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <p className="text-sm text-gray-600">
                  You're about to invest in {startup.name}'s {startup.fundingProgress.currentRound} round.
                  Payment will be processed using cryptocurrency via your connected wallet.
                </p>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => setShowInvestModal(false)}
                  className="flex-1 btn-secondary"
                >
                  Cancel
                </button>
                <button
                  onClick={handleInvest}
                  className="flex-1 btn-primary"
                  disabled={!investmentAmount || investmentAmount <= 0}
                >
                  Invest with Crypto
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupDetailPage;