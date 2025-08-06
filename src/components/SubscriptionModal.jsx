import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const SubscriptionModal = ({ onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [loading, setLoading] = useState(false);
  const [paid, setPaid] = useState(false);
  const { createSession } = usePaymentContext();

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: 0,
      features: [
        'Basic startup profiles',
        'Limited search filters',
        '5 connections per month',
        'Basic analytics'
      ]
    },
    {
      id: 'pro',
      name: 'Pro',
      price: 29,
      features: [
        'Full startup profiles',
        'Advanced search & filters',
        'Unlimited connections',
        'Portfolio analytics',
        'Real-time updates',
        'AI-powered matching',
        'Export capabilities'
      ],
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 99,
      features: [
        'Everything in Pro',
        'Custom matching algorithms',
        'API access',
        'Dedicated support',
        'White-label options',
        'Custom integrations',
        'Priority support'
      ]
    }
  ];

  const handleUpgrade = async () => {
    const plan = plans.find(p => p.id === selectedPlan);
    if (plan.price === 0) {
      setPaid(true);
      return;
    }

    setLoading(true);
    try {
      await createSession(`$${plan.price}`);
      setPaid(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (paid) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-content text-center" onClick={(e) => e.stopPropagation()}>
          <div className="mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="text-green-600" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-green-600">Payment Successful!</h2>
            <p className="text-gray-600 mt-2">
              Welcome to {plans.find(p => p.id === selectedPlan)?.name} plan. 
              You now have access to all premium features.
            </p>
          </div>
          <button onClick={onClose} className="btn btn-primary">
            Continue to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Upgrade Your Plan</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="space-y-4 mb-6">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                selectedPlan === plan.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              } ${plan.popular ? 'relative' : ''}`}
              onClick={() => setSelectedPlan(plan.id)}
            >
              {plan.popular && (
                <div className="absolute -top-2 left-4 bg-blue-500 text-white px-2 py-1 rounded text-xs">
                  Most Popular
                </div>
              )}
              
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <div className="text-2xl font-bold">
                    ${plan.price}
                    <span className="text-sm text-gray-600 font-normal">/month</span>
                  </div>
                </div>
                <div className={`w-4 h-4 border-2 rounded-full ${
                  selectedPlan === plan.id
                    ? 'border-blue-500 bg-blue-500'
                    : 'border-gray-300'
                }`}>
                  {selectedPlan === plan.id && (
                    <div className="w-2 h-2 bg-white rounded-full m-0.5"></div>
                  )}
                </div>
              </div>

              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-green-600" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="btn btn-outline flex-1"
          >
            Cancel
          </button>
          <button
            onClick={handleUpgrade}
            disabled={loading}
            className="btn btn-primary flex-1"
          >
            {loading 
              ? 'Processing...' 
              : selectedPlan === 'free' 
                ? 'Continue with Free' 
                : `Upgrade to ${plans.find(p => p.id === selectedPlan)?.name}`
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;