import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/UserContext';

const Onboarding = () => {
  const navigate = useNavigate();
  const { setUser } = useUser();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: '',
    investment_criteria: '',
    company: '',
    industry: '',
    stage: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      handleComplete();
    }
  };

  const handleComplete = () => {
    const userData = {
      id: Date.now(),
      ...formData,
      created_at: new Date().toISOString()
    };

    localStorage.setItem('startup-catalyst-user', JSON.stringify(userData));
    setUser(userData);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="card max-w-md w-full mx-4">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold">Welcome to Startup Catalyst</h1>
          <p className="text-gray-600">Let's set up your profile</p>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar mb-6">
          <div 
            className="progress-fill" 
            style={{ width: `${(step / 3) * 100}%` }}
          ></div>
        </div>

        {/* Step 1: Basic Info */}
        {step === 1 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Basic Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">I am a...</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  required
                >
                  <option value="">Select your role</option>
                  <option value="investor">Investor</option>
                  <option value="founder">Startup Founder</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Investor Criteria */}
        {step === 2 && formData.role === 'investor' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Investment Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Investment Criteria</label>
                <textarea
                  name="investment_criteria"
                  value={formData.investment_criteria}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="E.g., SaaS companies, early-stage, $10K-$100K range, tech-focused..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Preferred Industries</label>
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                  placeholder="Technology, Healthcare, Fintech..."
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Startup Info */}
        {step === 2 && formData.role === 'founder' && (
          <div>
            <h2 className="text-xl font-bold mb-4">Startup Information</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Company Name</label>
                <input
                  type="text"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Industry</label>
                <input
                  type="text"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Current Stage</label>
                <select
                  name="stage"
                  value={formData.stage}
                  onChange={handleInputChange}
                  className="w-full p-2 border border-gray-300 rounded-lg"
                >
                  <option value="">Select stage</option>
                  <option value="idea">Idea Stage</option>
                  <option value="mvp">MVP</option>
                  <option value="early">Early Stage</option>
                  <option value="growth">Growth Stage</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirmation */}
        {step === 3 && (
          <div>
            <h2 className="text-xl font-bold mb-4">Ready to Get Started!</h2>
            <div className="bg-blue-50 p-4 rounded-lg mb-4">
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Role:</strong> {formData.role}</p>
              {formData.role === 'investor' && (
                <p><strong>Investment Focus:</strong> {formData.industry || 'Not specified'}</p>
              )}
              {formData.role === 'founder' && (
                <p><strong>Company:</strong> {formData.company}</p>
              )}
            </div>
            <p className="text-gray-600 text-sm">
              Click "Complete Setup" to access your dashboard and start connecting with {formData.role === 'investor' ? 'startups' : 'investors'}.
            </p>
          </div>
        )}

        <div className="flex justify-between mt-6">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="btn btn-outline"
            >
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!formData.name || !formData.email || !formData.role}
            className="btn btn-primary ml-auto"
          >
            {step === 3 ? 'Complete Setup' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;