import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { TrendingUp, Users, Shield, Zap } from 'lucide-react';

const HomePage = () => {
  const { isLoggedIn } = useUser();

  const features = [
    {
      icon: <Users className="h-6 w-6 text-primary-600" />,
      title: 'Curated Startup Profiles',
      description: 'Access detailed, standardized overviews of startups with comprehensive metrics and milestones.'
    },
    {
      icon: <Zap className="h-6 w-6 text-primary-600" />,
      title: 'AI-Powered Matchmaking',
      description: 'Connect with relevant startups based on your investment criteria and risk appetite.'
    },
    {
      icon: <TrendingUp className="h-6 w-6 text-primary-600" />,
      title: 'Portfolio Dashboard',
      description: 'Track your investments in real-time with comprehensive ROI and milestone monitoring.'
    },
    {
      icon: <Shield className="h-6 w-6 text-primary-600" />,
      title: 'Funding Transparency',
      description: 'Get transparent updates on startup fundraising progress and financial health.'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Unlock funding and transparency for your{' '}
            <span className="text-primary-600">startup journey</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            A platform that connects investors and startups for funding and progress transparency.
            Discover opportunities, track investments, and grow together.
          </p>
          
          {!isLoggedIn ? (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/onboarding"
                className="btn-primary text-lg px-8 py-4"
              >
                Get Started
              </Link>
              <Link
                to="/startups"
                className="btn-secondary text-lg px-8 py-4"
              >
                Browse Startups
              </Link>
            </div>
          ) : (
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/startups"
                className="btn-primary text-lg px-8 py-4"
              >
                Explore Startups
              </Link>
              <Link
                to="/portfolio"
                className="btn-secondary text-lg px-8 py-4"
              >
                View Portfolio
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Everything you need to succeed
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our platform provides comprehensive tools for both investors and startups to thrive in the funding ecosystem.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-4">
            Ready to accelerate your investment journey?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Join thousands of investors and startups already using Startup Catalyst.
          </p>
          {!isLoggedIn && (
            <Link
              to="/onboarding"
              className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-8 rounded-lg transition-colors duration-200 text-lg"
            >
              Start Your Journey
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;