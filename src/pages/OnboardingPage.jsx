import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { User, Building, CreditCard } from 'lucide-react';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const { login } = useUser();
  const { createSession } = usePaymentContext();
  
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    investment_criteria: {},
    subscription: 'free'
  });
  const [paid, setPaid] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({
      ...prev,
      role
    }));
    setStep(2);
  };

  const handleCriteriaChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      investment_criteria: {
        ...prev.investment_criteria,
        [field]: value
      }
    }));
  };

  const handlePayment = async () => {
    try {
      await createSession('$29');
      setPaid(true);
      setFormData(prev => ({ ...prev, subscription: 'pro' }));
      setStep(4);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const handleSubmit = () => {
    const userData = {
      ...formData,
      id: Date.now().toString()
    };
    login(userData);
    navigate('/startups');
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-2xl font-bold text-gray-900">Welcome to Startup Catalyst</h1>
              <span className="text-sm text-gray-500">Step {step} of 4</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step / 4) * 100}%` }}
              ></div>
            </div>
          </div>

          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Tell us about yourself</h2>
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="input-field"
                    placeholder="Enter your email"
                  />
                </div>
              </div>
              <h3 className="text-lg font-medium mb-4">What describes you best?</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  onClick={() => handleRoleSelect('investor')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
                >
                  <User className="h-8 w-8 text-primary-600 mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">Investor</h4>
                  <p className="text-gray-600 text-sm">I want to discover and invest in promising startups</p>
                </button>
                <button
                  onClick={() => handleRoleSelect('startup')}
                  className="p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors text-left"
                >
                  <Building className="h-8 w-8 text-primary-600 mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-2">Startup Founder</h4>
                  <p className="text-gray-600 text-sm">I want to raise funding and showcase my startup</p>
                </button>
              </div>
            </div>
          )}

          {step === 2 && formData.role === 'investor' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Investment Preferences</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Industries
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['FinTech', 'HealthTech', 'EdTech', 'CleanTech', 'AI/ML', 'SaaS'].map(industry => (
                      <button
                        key={industry}
                        onClick={() => {
                          const current = formData.investment_criteria.industries || [];
                          const updated = current.includes(industry)
                            ? current.filter(i => i !== industry)
                            : [...current, industry];
                          handleCriteriaChange('industries', updated);
                        }}
                        className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                          (formData.investment_criteria.industries || []).includes(industry)
                            ? 'bg-primary-100 border-primary-500 text-primary-700'
                            : 'bg-white border-gray-300 text-gray-700 hover:border-gray-400'
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Investment Range
                  </label>
                  <select
                    value={formData.investment_criteria.range || ''}
                    onChange={(e) => handleCriteriaChange('range', e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select range</option>
                    <option value="5k-25k">$5K - $25K</option>
                    <option value="25k-100k">$25K - $100K</option>
                    <option value="100k-500k">$100K - $500K</option>
                    <option value="500k+">$500K+</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Preferred Stage
                  </label>
                  <select
                    value={formData.investment_criteria.stage || ''}
                    onChange={(e) => handleCriteriaChange('stage', e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select stage</option>
                    <option value="pre-seed">Pre-Seed</option>
                    <option value="seed">Seed</option>
                    <option value="series-a">Series A</option>
                    <option value="series-b">Series B+</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="btn-primary"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 2 && formData.role === 'startup' && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Startup Details</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={formData.investment_criteria.companyName || ''}
                    onChange={(e) => handleCriteriaChange('companyName', e.target.value)}
                    className="input-field"
                    placeholder="Enter your company name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Industry
                  </label>
                  <select
                    value={formData.investment_criteria.industry || ''}
                    onChange={(e) => handleCriteriaChange('industry', e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select industry</option>
                    <option value="fintech">FinTech</option>
                    <option value="healthtech">HealthTech</option>
                    <option value="edtech">EdTech</option>
                    <option value="cleantech">CleanTech</option>
                    <option value="ai">AI/ML</option>
                    <option value="saas">SaaS</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Current Stage
                  </label>
                  <select
                    value={formData.investment_criteria.currentStage || ''}
                    onChange={(e) => handleCriteriaChange('currentStage', e.target.value)}
                    className="input-field"
                  >
                    <option value="">Select stage</option>
                    <option value="idea">Idea Stage</option>
                    <option value="pre-seed">Pre-Seed</option>
                    <option value="seed">Seed</option>
                    <option value="series-a">Series A</option>
                  </select>
                </div>
              </div>
              <div className="flex justify-between mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="btn-secondary"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="btn-primary"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-xl font-semibold mb-6">Choose Your Plan</h2>
              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="border-2 border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold mb-2">Free Plan</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-4">$0<span className="text-sm font-normal">/month</span></p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li>• Browse up to 10 startups</li>
                    <li>• Basic startup profiles</li>
                    <li>• Limited portfolio tracking</li>
                  </ul>
                  <button
                    onClick={() => setStep(4)}
                    className="w-full btn-secondary"
                  >
                    Start Free
                  </button>
                </div>
                
                <div className="border-2 border-primary-500 rounded-lg p-6 relative">
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                      RECOMMENDED
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Pro Plan</h3>
                  <p className="text-3xl font-bold text-gray-900 mb-4">$29<span className="text-sm font-normal">/month</span></p>
                  <ul className="space-y-2 text-sm text-gray-600 mb-6">
                    <li>• Unlimited startup access</li>
                    <li>• AI-powered matchmaking</li>
                    <li>• Advanced portfolio analytics</li>
                    <li>• Direct founder messaging</li>
                    <li>• Investment tracking tools</li>
                  </ul>
                  <button
                    onClick={handlePayment}
                    className="w-full btn-primary flex items-center justify-center space-x-2"
                  >
                    <CreditCard className="h-4 w-4" />
                    <span>Subscribe with Crypto</span>
                  </button>
                </div>
              </div>
              
              <div className="flex justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="btn-secondary"
                >
                  Back
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Startup Catalyst!</h2>
                <p className="text-gray-600">
                  {paid ? 'Your Pro subscription is active.' : 'Your free account is ready.'} 
                  {' '}Let's start exploring opportunities.
                </p>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <h3 className="font-semibold text-gray-900 mb-2">Account Summary</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Name:</strong> {formData.name}</p>
                  <p><strong>Role:</strong> {formData.role}</p>
                  <p><strong>Plan:</strong> {paid ? 'Pro' : 'Free'}</p>
                </div>
              </div>
              
              <button
                onClick={handleSubmit}
                className="btn-primary text-lg px-8 py-4"
              >
                Start Exploring
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingPage;