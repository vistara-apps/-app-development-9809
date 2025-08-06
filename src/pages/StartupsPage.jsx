import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useData } from '../contexts/DataContext';
import { useUser } from '../contexts/UserContext';
import { Search, Filter, MapPin, TrendingUp, Users, Calendar } from 'lucide-react';
import OpenAI from 'openai';

const StartupsPage = () => {
  const { startups, isLoading } = useData();
  const { user } = useUser();
  const [filteredStartups, setFilteredStartups] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    industry: '',
    stage: '',
    location: ''
  });
  const [showMatchmaking, setShowMatchmaking] = useState(false);
  const [aiRecommendations, setAiRecommendations] = useState([]);

  useEffect(() => {
    if (!isLoading) {
      setFilteredStartups(startups);
    }
  }, [startups, isLoading]);

  useEffect(() => {
    let filtered = startups;

    if (searchTerm) {
      filtered = filtered.filter(startup =>
        startup.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        startup.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        startup.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    if (filters.industry) {
      filtered = filtered.filter(startup => startup.industry === filters.industry);
    }

    if (filters.stage) {
      filtered = filtered.filter(startup => startup.stage === filters.stage);
    }

    if (filters.location) {
      filtered = filtered.filter(startup =>
        startup.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredStartups(filtered);
  }, [searchTerm, filters, startups]);

  const getAIRecommendations = async () => {
    if (!user?.investment_criteria) return;

    try {
      const openai = new OpenAI({
        apiKey: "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",
        baseURL: "https://openrouter.ai/api/v1",
        dangerouslyAllowBrowser: true,
      });

      const prompt = `Based on these investment criteria:
      - Industries: ${user.investment_criteria.industries?.join(', ') || 'Any'}
      - Stage: ${user.investment_criteria.stage || 'Any'}
      - Range: ${user.investment_criteria.range || 'Any'}
      
      And these available startups:
      ${startups.map(s => `${s.name} (${s.industry}, ${s.stage}): ${s.description}`).join('\n')}
      
      Recommend the top 3 startups that match best and explain why in 2-3 sentences each.`;

      const completion = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 500
      });

      setAiRecommendations(completion.choices[0].message.content);
      setShowMatchmaking(true);
    } catch (error) {
      console.error('AI recommendations failed:', error);
    }
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      industry: '',
      stage: '',
      location: ''
    });
    setSearchTerm('');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading startups...</p>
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
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Discover Startups</h1>
              <p className="text-gray-600">Explore curated startup profiles and investment opportunities</p>
            </div>
            
            {user?.role === 'investor' && user?.subscription === 'pro' && (
              <button
                onClick={getAIRecommendations}
                className="btn-primary flex items-center space-x-2 mt-4 md:mt-0"
              >
                <TrendingUp className="h-4 w-4" />
                <span>AI Matchmaking</span>
              </button>
            )}
          </div>

          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex flex-col lg:flex-row lg:items-center space-y-4 lg:space-y-0 lg:space-x-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search startups, industries, or keywords..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 input-field"
                  />
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
                <select
                  value={filters.industry}
                  onChange={(e) => handleFilterChange('industry', e.target.value)}
                  className="input-field min-w-32"
                >
                  <option value="">All Industries</option>
                  <option value="FinTech">FinTech</option>
                  <option value="HealthTech">HealthTech</option>
                  <option value="EdTech">EdTech</option>
                  <option value="CleanTech">CleanTech</option>
                </select>
                
                <select
                  value={filters.stage}
                  onChange={(e) => handleFilterChange('stage', e.target.value)}
                  className="input-field min-w-32"
                >
                  <option value="">All Stages</option>
                  <option value="Pre-Seed">Pre-Seed</option>
                  <option value="Seed">Seed</option>
                  <option value="Series A">Series A</option>
                  <option value="Series B">Series B</option>
                </select>
                
                <button
                  onClick={clearFilters}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Filter className="h-4 w-4" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* AI Recommendations Modal */}
        {showMatchmaking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-96 overflow-y-auto">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold">AI Recommendations</h3>
                <button
                  onClick={() => setShowMatchmaking(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <div className="prose text-gray-600 whitespace-pre-line">
                {aiRecommendations}
              </div>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredStartups.length} of {startups.length} startups
          </p>
        </div>

        {/* Startup Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredStartups.map((startup) => (
            <Link
              key={startup.id}
              to={`/startups/${startup.id}`}
              className="block bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="text-2xl">{startup.logo}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{startup.name}</h3>
                      <p className="text-sm text-gray-500">{startup.industry}</p>
                    </div>
                  </div>
                  <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded-full">
                    {startup.stage}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {startup.description}
                </p>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Revenue:</span>
                    <span className="font-medium">{startup.metrics.revenue}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Growth:</span>
                    <span className="font-medium text-green-600">{startup.metrics.growth}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">Team:</span>
                    <span className="font-medium">{startup.metrics.employees} people</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="h-4 w-4 mr-1" />
                    {startup.location}
                  </div>
                  <div className="flex space-x-1">
                    {startup.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Funding Progress Bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-500">Funding Progress</span>
                    <span className="font-medium">{startup.fundingProgress.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary-600 h-2 rounded-full"
                      style={{ width: `${startup.fundingProgress.progress}%` }}
                    ></div>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>{startup.fundingProgress.raisedAmount}</span>
                    <span>{startup.fundingProgress.targetAmount}</span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {filteredStartups.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No startups found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
            <button onClick={clearFilters} className="btn-primary">
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupsPage;