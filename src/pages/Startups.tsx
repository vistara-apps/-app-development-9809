import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { mockStartups } from '../data/mockData';
import { Search, Filter, MapPin, Users, TrendingUp, ExternalLink, Heart } from 'lucide-react';

const Startups: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [selectedStage, setSelectedStage] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const industries = [...new Set(mockStartups.map(s => s.industry))];
  const stages = [...new Set(mockStartups.map(s => s.stage))];

  const filteredStartups = useMemo(() => {
    return mockStartups.filter(startup => {
      const matchesSearch = startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           startup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           startup.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesIndustry = !selectedIndustry || startup.industry === selectedIndustry;
      const matchesStage = !selectedStage || startup.stage === selectedStage;
      
      return matchesSearch && matchesIndustry && matchesStage;
    });
  }, [searchTerm, selectedIndustry, selectedStage]);

  const toggleFavorite = (startupId: string) => {
    setFavorites(prev => 
      prev.includes(startupId) 
        ? prev.filter(id => id !== startupId)
        : [...prev, startupId]
    );
  };

  const getProgressPercentage = (startup: any) => {
    return (startup.funding_progress.raised_amount / startup.funding_progress.target_amount) * 100;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'text-success-600 bg-success-50';
      case 'closing_soon': return 'text-warning-600 bg-warning-50';
      case 'closed': return 'text-gray-600 bg-gray-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Browse Startups</h1>
        <p className="text-gray-600">Discover and invest in promising startups</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search startups..."
              className="pl-10 input"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="input"
            value={selectedIndustry}
            onChange={(e) => setSelectedIndustry(e.target.value)}
          >
            <option value="">All Industries</option>
            {industries.map(industry => (
              <option key={industry} value={industry}>{industry}</option>
            ))}
          </select>
          
          <select
            className="input"
            value={selectedStage}
            onChange={(e) => setSelectedStage(e.target.value)}
          >
            <option value="">All Stages</option>
            {stages.map(stage => (
              <option key={stage} value={stage}>{stage}</option>
            ))}
          </select>
          
          <button className="btn-secondary flex items-center justify-center">
            <Filter className="h-4 w-4 mr-2" />
            More Filters
          </button>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-gray-600">
          Showing {filteredStartups.length} of {mockStartups.length} startups
        </p>
      </div>

      {/* Startup Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredStartups.map((startup) => (
          <div key={startup.id} className="card hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <img 
                  src={startup.logo} 
                  alt={`${startup.name} logo`}
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{startup.name}</h3>
                  <div className="flex items-center text-gray-600 text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {startup.location}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => toggleFavorite(startup.id)}
                  className={`p-2 rounded-full transition-colors ${
                    favorites.includes(startup.id) 
                      ? 'text-red-500 bg-red-50' 
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart className="h-5 w-5" fill={favorites.includes(startup.id) ? 'currentColor' : 'none'} />
                </button>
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

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">
                {startup.industry}
              </span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                {startup.stage}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(startup.funding_progress.round_status)}`}>
                {startup.funding_progress.round_status.replace('_', ' ')}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-4 line-clamp-2">{startup.description}</p>

            {/* Metrics */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <div className="text-sm text-gray-600">Revenue</div>
                <div className="font-semibold text-gray-900">{startup.metrics.revenue}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Growth Rate</div>
                <div className="font-semibold text-success-600 flex items-center">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  {startup.metrics.growth_rate}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Team Size</div>
                <div className="font-semibold text-gray-900 flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {startup.employees}
                </div>
              </div>
              <div>
                <div className="text-sm text-gray-600">Customers</div>
                <div className="font-semibold text-gray-900">{startup.metrics.customers}</div>
              </div>
            </div>

            {/* Funding Progress */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Funding Progress ({startup.funding_progress.current_round})
                </span>
                <span className="text-sm text-gray-600">
                  ${(startup.funding_progress.raised_amount / 1000000).toFixed(1)}M / ${(startup.funding_progress.target_amount / 1000000).toFixed(1)}M
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-primary-600 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min(getProgressPercentage(startup), 100)}%` }}
                />
              </div>
              <div className="text-xs text-gray-600 mt-1">
                {startup.funding_progress.investors_count} investors
              </div>
            </div>

            {/* Action Button */}
            <Link 
              to={`/startups/${startup.id}`}
              className="w-full btn-primary text-center block"
            >
              View Details
            </Link>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredStartups.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 text-lg mb-2">No startups found</div>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </div>
      )}
    </div>
  );
};

export default Startups;