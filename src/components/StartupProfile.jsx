import React from 'react';
import { X, MapPin, Users, TrendingUp, Calendar, CheckCircle, Circle } from 'lucide-react';

const StartupProfile = ({ startup, onClose, onInterest }) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold">{startup.name}</h2>
            <p className="text-gray-600">{startup.industry}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-6">
          {/* Basic Info */}
          <div>
            <h3 className="font-bold mb-3">About</h3>
            <p className="text-gray-700 mb-4">{startup.description}</p>
            
            <div className="grid grid-2 gap-4">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-gray-400" />
                <span>{startup.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-gray-400" />
                <span>Founded {startup.founded}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={16} className="text-gray-400" />
                <span>{startup.employees} employees</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp size={16} className="text-gray-400" />
                <span>{startup.stage}</span>
              </div>
            </div>
          </div>

          {/* Funding Progress */}
          <div>
            <h3 className="font-bold mb-3">Funding Progress</h3>
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between mb-2">
                <span>Goal: ${(startup.funding_goal / 1000000).toFixed(1)}M</span>
                <span>Raised: ${(startup.funding_raised / 1000000).toFixed(1)}M</span>
              </div>
              <div className="progress-bar mb-2">
                <div 
                  className="progress-fill" 
                  style={{ width: `${startup.funding_progress}%` }}
                ></div>
              </div>
              <div className="text-center text-sm text-gray-600">
                {startup.funding_progress}% Complete
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div>
            <h3 className="font-bold mb-3">Key Metrics</h3>
            <div className="grid grid-3 gap-4">
              <div className="text-center p-3 bg-blue-50 rounded-lg">
                <div className="text-xl font-bold text-blue-600">
                  ${(startup.metrics.revenue / 1000).toFixed(0)}K
                </div>
                <div className="text-sm text-gray-600">Annual Revenue</div>
              </div>
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-xl font-bold text-green-600">
                  {startup.metrics.growth_rate}%
                </div>
                <div className="text-sm text-gray-600">Growth Rate</div>
              </div>
              <div className="text-center p-3 bg-purple-50 rounded-lg">
                <div className="text-xl font-bold text-purple-600">
                  {startup.metrics.customers}
                </div>
                <div className="text-sm text-gray-600">Customers</div>
              </div>
            </div>
          </div>

          {/* Team */}
          <div>
            <h3 className="font-bold mb-3">Key Team Members</h3>
            <div className="space-y-3">
              {startup.team.map((member, index) => (
                <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <div className="font-medium">{member.name}</div>
                    <div className="text-sm text-gray-600">{member.role}</div>
                  </div>
                  <div className="text-sm text-gray-500">{member.background}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Milestones */}
          <div>
            <h3 className="font-bold mb-3">Milestones</h3>
            <div className="space-y-3">
              {startup.milestones.map((milestone, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  {milestone.completed ? (
                    <CheckCircle className="text-green-600" size={20} />
                  ) : (
                    <Circle className="text-gray-400" size={20} />
                  )}
                  <div className="flex-1">
                    <div className="font-medium">{milestone.title}</div>
                    <div className="text-sm text-gray-600">
                      Target: {new Date(milestone.date).toLocaleDateString()}
                    </div>
                  </div>
                  <span className={`status-badge ${
                    milestone.completed ? 'status-active' : 'status-funding'
                  }`}>
                    {milestone.completed ? 'Completed' : 'Pending'}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t">
            <button 
              onClick={onInterest}
              className={`btn flex-1 ${
                startup.interested ? 'btn-secondary' : 'btn-primary'
              }`}
            >
              {startup.interested ? 'Remove from Watchlist' : 'Add to Watchlist'}
            </button>
            <button className="btn btn-outline flex-1">
              Contact Startup
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StartupProfile;