import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { plansAPI } from '../../services/api';

export default function Plans() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const { data: plansData, isLoading } = useQuery({
    queryKey: ['plans'],
    queryFn: () => plansAPI.getAll()
  });

  const plans = plansData?.data || [];

  if (isLoading) {
    return <div className="p-6">Loading plans...</div>;
  }

  return (
    <div className="py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
        <p className="text-gray-600 mt-4">Choose the plan that best fits your needs</p>

        <div className="mt-8 flex justify-center gap-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              billingCycle === 'monthly'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-900'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-2 rounded-lg font-semibold transition ${
              billingCycle === 'yearly'
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-900'
            }`}
          >
            Yearly
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan: any) => (
          <div
            key={plan.id}
            className={`rounded-lg shadow-lg overflow-hidden transition transform hover:scale-105 ${
              plan.name === 'Pro' ? 'border-4 border-blue-600' : ''
            }`}
          >
            <div className={`${
              plan.name === 'Pro' ? 'bg-blue-600' : 'bg-gray-100'
            } p-6 text-center`}>
              <h3 className={`text-2xl font-bold ${
                plan.name === 'Pro' ? 'text-white' : 'text-gray-900'
              }`}>
                {plan.name}
              </h3>
              {plan.name === 'Pro' && (
                <span className="inline-block bg-yellow-400 text-yellow-900 text-xs px-3 py-1 rounded-full mt-2 font-semibold">
                  POPULAR
                </span>
              )}
            </div>

            <div className="p-6">
              <div className="text-center mb-6">
                <span className="text-5xl font-bold text-gray-900">
                  ₹{billingCycle === 'monthly' ? plan.monthlyPrice : (plan.yearlyPrice || plan.monthlyPrice * 12)}
                </span>
                <span className="text-gray-600 ml-2">{billingCycle === 'monthly' ? '/month' : '/year'}</span>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {billingCycle === 'monthly' ? plan.monthlyCredits : (plan.yearlyCredits || plan.monthlyCredits * 12)} Credits/month
                </div>
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  {plan.storageLimit}GB Storage
                </div>
                <div className="flex items-center text-gray-700">
                  <svg className="w-5 h-5 mr-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Priority Support
                </div>
              </div>

              <button
                className={`w-full py-3 rounded-lg font-semibold transition ${
                  plan.name === 'Pro'
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                }`}
              >
                {plan.monthlyPrice === 0 ? 'Current Plan' : 'Upgrade'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
