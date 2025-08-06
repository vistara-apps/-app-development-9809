import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { TrendingUp, Users, PieChart, BarChart3, ArrowRight, CheckCircle } from 'lucide-react';

const Home: React.FC = () => {
  const { isAuthenticated } = useUser();

  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: "Curated Startup Profiles",
      description: "Access detailed, standardized startup overviews with metrics, milestones, and funding progress."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-primary-600" />,
      title: "AI-Powered Matchmaking",
      description: "Connect with relevant startups based on your investment criteria and risk appetite."
    },
    {
      icon: <PieChart className="h-8 w-8 text-primary-600" />,
      title: "Portfolio Management",
      description: "Track your investments, monitor performance, and get real-time updates on your portfolio."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-primary-600" />,
      title: "Funding Progress Tracking",
      description: "Stay informed on startup financial health and fundraising progress with transparent updates."
    }
  ];

  const pricingTiers = [
    {
      name: "Free",
      price: "$0",
      period: "/month",
      features: [
        "Access to basic startup profiles",
        "Limited search filters",
        "Community discussions",
        "Basic portfolio tracking"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Basic",
      price: "$29",
      period: "/month",
      features: [
        "Full startup database access",
        "Advanced search & filters",
        "AI matchmaking (10/month)",
        "Portfolio analytics",
        "Email notifications"
      ],
      cta: "Upgrade to Basic",
      popular: false
    },
    {
      name: "Premium",
      price: "$99",
      period: "/month",
      features: [
        "Everything in Basic",
        "Unlimited AI matchmaking",
        "Priority startup access",
        "Advanced analytics",
        "Direct founder messaging",
        "Custom reports"
      ],
      cta: "Go Premium",
      popular: true
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">
              Unlock funding and transparency for your startup journey
            </h1>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Connect investors with promising startups through our comprehensive platform featuring 
              curated profiles, AI-powered matching, and transparent progress tracking.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isAuthenticated ? (
                <>
                  <Link to="/onboarding" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
                    Get Started Free
                  </Link>
                  <Link to="/startups" className="border border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white hover:text-primary-600 transition-colors">
                    Browse Startups
                  </Link>
                </>
              ) : (
                <Link to="/dashboard" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center">
                  Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Everything you need to make informed investment decisions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our platform bridges the gap between investors and startups with comprehensive tools and transparent data.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Choose the plan that fits your needs
            </h2>
            <p className="text-xl text-gray-600">
              Start free and upgrade as your investment portfolio grows
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingTiers.map((tier, index) => (
              <div key={index} className={`card relative ${tier.popular ? 'ring-2 ring-primary-500' : ''}`}>
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">{tier.name}</h3>
                  <div className="mt-2">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    <span className="text-gray-600">{tier.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-success-500 mr-3" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-medium transition-colors ${
                  tier.popular 
                    ? 'bg-primary-600 text-white hover:bg-primary-700' 
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}>
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to start your investment journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8">
            Join thousands of investors and startups already using Startup Catalyst
          </p>
          {!isAuthenticated && (
            <Link to="/onboarding" className="bg-white text-primary-600 px-8 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors">
              Get Started Today
            </Link>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;