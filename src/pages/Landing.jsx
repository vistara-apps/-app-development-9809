import React from 'react';
import { Link } from 'react-router-dom';
import { BarChart3, Users, TrendingUp, Shield } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="container">
          <div className="py-20 text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <BarChart3 size={48} />
              <h1 className="text-4xl font-bold">Startup Catalyst</h1>
            </div>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Unlock funding and transparency for your startup journey. Connect investors with innovative startups through our comprehensive platform.
            </p>
            <div className="flex gap-4 justify-center">
              <Link to="/onboarding" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="#features" className="btn btn-outline">
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Everything you need to succeed
          </h2>
          <div className="grid grid-3">
            <div className="card text-center">
              <Users className="mx-auto mb-4 text-blue-600" size={48} />
              <h3 className="text-xl font-bold mb-4">Curated Startup Profiles</h3>
              <p className="text-gray-600">
                Detailed, standardized overviews of startups with metrics, milestones, and funding progress.
              </p>
            </div>
            <div className="card text-center">
              <TrendingUp className="mx-auto mb-4 text-green-600" size={48} />
              <h3 className="text-xl font-bold mb-4">Smart Matchmaking</h3>
              <p className="text-gray-600">
                AI-powered algorithm that connects investors with relevant startups based on your criteria.
              </p>
            </div>
            <div className="card text-center">
              <Shield className="mx-auto mb-4 text-purple-600" size={48} />
              <h3 className="text-xl font-bold mb-4">Portfolio Management</h3>
              <p className="text-gray-600">
                Real-time tracking of investments, milestones, and ROI for your startup portfolio.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gray-50">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">
            Choose your plan
          </h2>
          <div className="grid grid-3 max-w-4xl mx-auto">
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Free</h3>
              <div className="text-3xl font-bold mb-4">$0<span className="text-sm text-gray-600">/month</span></div>
              <ul className="space-y-2 mb-6">
                <li>✓ Basic startup profiles</li>
                <li>✓ Limited search filters</li>
                <li>✓ 5 connections per month</li>
              </ul>
              <Link to="/onboarding" className="btn btn-outline w-full">
                Get Started
              </Link>
            </div>
            <div className="card border-2 border-blue-500">
              <div className="bg-blue-500 text-white text-center py-2 rounded-t-lg -m-6 mb-4">
                Most Popular
              </div>
              <h3 className="text-xl font-bold mb-4">Pro</h3>
              <div className="text-3xl font-bold mb-4">$29<span className="text-sm text-gray-600">/month</span></div>
              <ul className="space-y-2 mb-6">
                <li>✓ Full startup profiles</li>
                <li>✓ Advanced search & filters</li>
                <li>✓ Unlimited connections</li>
                <li>✓ Portfolio analytics</li>
                <li>✓ Real-time updates</li>
              </ul>
              <Link to="/onboarding" className="btn btn-primary w-full">
                Start Pro
              </Link>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold mb-4">Enterprise</h3>
              <div className="text-3xl font-bold mb-4">$99<span className="text-sm text-gray-600">/month</span></div>
              <ul className="space-y-2 mb-6">
                <li>✓ Everything in Pro</li>
                <li>✓ Custom matching algorithms</li>
                <li>✓ API access</li>
                <li>✓ Dedicated support</li>
                <li>✓ White-label options</li>
              </ul>
              <Link to="/onboarding" className="btn btn-secondary w-full">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <BarChart3 size={32} />
            <span className="text-xl font-bold">Startup Catalyst</span>
          </div>
          <p className="text-gray-400">
            Connecting investors and startups for a better future.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;