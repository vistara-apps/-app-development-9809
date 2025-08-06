import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { User, Building, CreditCard } from 'lucide-react';

const Onboarding: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '' as 'investor' | 'founder',
    industries: [] as string[],
    stages: [] as string[],
    min_amount: 0,
    max_amount: 0,
    geographic_focus: [] as string[],
    subscription_tier: 'free' as 'free' | 'basic' | 'premium'
  });
  const [paid, setPaid] = useState(false);
  
  const { setUser } = useUser();
  const { createSession } = usePaymentContext();
  const navigate = useNavigate();

  const industries = ['FinTech', 'HealthTech', 'AI/ML', 'E-commerce', 'SaaS', 'CleanTech', 'EdTech', 'Gaming'];
  const stages = ['Pre-seed', 'Seed', 'Series A', 'Series B', 'Series C+'];
  const regions = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Africa', 'Middle East'];

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handlePayment = async (tier: 'basic' | 'premium') => {
    try {
      const amount = tier === 'basic' ? '$29' : '$99';
      await createSession(amount);
      setPaid(true);
      setFormData({ ...formData, subscription_tier: tier });
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const handleComplete = () => {
    const newUser = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      role: formData.role,
      investment_criteria: formData.role === 'investor' ? {
        industries: formData.industries,
        stages: formData.stages,
        min_amount: formData.min_amount,
        max_amount: formData.max_amount,
        geographic_focus: formData.geographic_focus
      } : undefined,
      subscription_tier: formData.subscription_tier
    };
    
    setUser(newUser);
    navigate('/dashboard');
  };

  const toggleSelection = (item: string, field: 'industries' | 'stages' | 'geographic_focus') => {
    const current = formData[field];
    const updated = current.includes(item) 
      ? current.filter(i => i !== item)
      : [...current, item];
    setFormData({ ...formData, [field]: updated });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg shadow-md p-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              {[1, 2, 3, 4].map((num) => (
                <div
                  key={num}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step >= num ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {num}
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step - 1) * 33.33}%` }}
              />
            </div>
          </div>

          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Welcome to Startup Catalyst</h2>
              <div className="space-y-6">
                <div>
                  <label className="label">Full Name</label>
                  <input
                    type="text"
                    className="input"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your full name"
                  />
                </div>
                <div>
                  <label className="label">Email Address</label>
                  <input
                    type="email"
                    className="input"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Enter your email"
                  />
                </div>
                <div>
                  <label className="label">I am a:</label>
                  <div className="grid grid-cols-2 gap-4 mt-2">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'investor' })}
                      className={`p-4 border-2 rounded-lg text-left transition-colors ${
                        formData.role === 'investor' 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <User className="h-6 w-6 mb-2 text-primary-600" />
                      <div className="font-medium">Investor</div>
                      <div className="text-sm text-gray-600">Looking to invest in startups</div>
                    </button>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, role: 'founder' })}
                      className={`p-4 border-2 rounded-lg text-left transition-colors ${
                        formData.role === 'founder' 
                          ? 'border-primary-500 bg-primary-50' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <Building className="h-6 w-6 mb-2 text-primary-600" />
                      <div className="font-medium">Startup Founder</div>
                      <div className="text-sm text-gray-600">Seeking investment for my startup</div>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Investment Criteria (Investors only) */}
          {step === 2 && formData.role === 'investor' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Investment Preferences</h2>
              <div className="space-y-6">
                <div>
                  <label className="label">Preferred Industries</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {industries.map((industry) => (
                      <button
                        key={industry}
                        type="button"
                        onClick={() => toggleSelection(industry, 'industries')}
                        className={`p-3 text-left border rounded-lg transition-colors ${
                          formData.industries.includes(industry)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">Investment Stages</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {stages.map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => toggleSelection(stage, 'stages')}
                        className={`p-3 text-left border rounded-lg transition-colors ${
                          formData.stages.includes(stage)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="label">Minimum Investment ($)</label>
                    <input
                      type="number"
                      className="input"
                      value={formData.min_amount}
                      onChange={(e) => setFormData({ ...formData, min_amount: parseInt(e.target.value) || 0 })}
                      placeholder="10,000"
                    />
                  </div>
                  <div>
                    <label className="label">Maximum Investment ($)</label>
                    <input
                      type="number"
                      className="input"
                      value={formData.max_amount}
                      onChange={(e) => setFormData({ ...formData, max_amount: parseInt(e.target.value) || 0 })}
                      placeholder="500,000"
                    />
                  </div>
                </div>
                <div>
                  <label className="label">Geographic Focus</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {regions.map((region) => (
                      <button
                        key={region}
                        type="button"
                        onClick={() => toggleSelection(region, 'geographic_focus')}
                        className={`p-3 text-left border rounded-lg transition-colors ${
                          formData.geographic_focus.includes(region)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {region}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Startup Info (Founders) */}
          {step === 2 && formData.role === 'founder' && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Startup Information</h2>
              <div className="space-y-6">
                <div>
                  <label className="label">Industry</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {industries.map((industry) => (
                      <button
                        key={industry}
                        type="button"
                        onClick={() => setFormData({ ...formData, industries: [industry] })}
                        className={`p-3 text-left border rounded-lg transition-colors ${
                          formData.industries.includes(industry)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {industry}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="label">Current Stage</label>
                  <div className="grid grid-cols-2 gap-3 mt-2">
                    {stages.map((stage) => (
                      <button
                        key={stage}
                        type="button"
                        onClick={() => setFormData({ ...formData, stages: [stage] })}
                        className={`p-3 text-left border rounded-lg transition-colors ${
                          formData.stages.includes(stage)
                            ? 'border-primary-500 bg-primary-50 text-primary-700'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {stage}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Subscription Plan */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Your Plan</h2>
              <div className="space-y-4">
                <div className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                  formData.subscription_tier === 'free' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}
                onClick={() => setFormData({ ...formData, subscription_tier: 'free' })}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium">Free Plan</h3>
                      <p className="text-gray-600">Basic access to startup profiles</p>
                    </div>
                    <div className="text-2xl font-bold">$0</div>
                  </div>
                </div>
                
                <div className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                  formData.subscription_tier === 'basic' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium">Basic Plan</h3>
                      <p className="text-gray-600">Full database access + AI matching</p>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">$29</div>
                      <div className="text-sm text-gray-600">/month</div>
                    </div>
                  </div>
                  {!paid && formData.subscription_tier !== 'basic' && (
                    <button 
                      onClick={() => handlePayment('basic')}
                      className="mt-4 w-full btn-primary flex items-center justify-center"
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Pay with Crypto
                    </button>
                  )}
                  {paid && formData.subscription_tier === 'basic' && (
                    <div className="mt-4 text-center text-success-600 font-medium">
                      ✓ Payment Successful
                    </div>
                  )}
                </div>
                
                <div className={`border-2 rounded-lg p-6 cursor-pointer transition-colors ${
                  formData.subscription_tier === 'premium' ? 'border-primary-500 bg-primary-50' : 'border-gray-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-medium">Premium Plan</h3>
                      <p className="text-gray-600">Everything + priority access & analytics</p>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">$99</div>
                      <div className="text-sm text-gray-600">/month</div>
                    </div>
                  </div>
                  {!paid && formData.subscription_tier !== 'premium' && (
                    <button 
                      onClick={() => handlePayment('premium')}
                      className="mt-4 w-full btn-primary flex items-center justify-center"
                    >
                      <CreditCard className="mr-2 h-4 w-4" />
                      Pay with Crypto
                    </button>
                  )}
                  {paid && formData.subscription_tier === 'premium' && (
                    <div className="mt-4 text-center text-success-600 font-medium">
                      ✓ Payment Successful
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Complete */}
          {step === 4 && (
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">You're All Set!</h2>
              <p className="text-gray-600 mb-8">
                Welcome to Startup Catalyst. Your account has been created and you're ready to start exploring.
              </p>
              <button onClick={handleComplete} className="btn-primary px-8 py-3">
                Go to Dashboard
              </button>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 4 && (
            <div className="flex justify-between mt-8">
              <button
                onClick={handleBack}
                disabled={step === 1}
                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>
              <button
                onClick={handleNext}
                disabled={
                  (step === 1 && (!formData.name || !formData.email || !formData.role)) ||
                  (step === 2 && formData.role === 'investor' && formData.industries.length === 0) ||
                  (step === 2 && formData.role === 'founder' && formData.industries.length === 0)
                }
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Onboarding;