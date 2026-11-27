import React, { useState, useEffect } from 'react';
import { Check, Sparkles, AlertCircle, RefreshCw, ArrowRight } from 'lucide-react';
import api from '../api/axiosInstance';

export default function PlanCards({ onSelectPlan, selectedPlanId }) {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPlans = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await api.get('/plans');
      setPlans(res.data);
    } catch (err) {
      console.error('Failed to fetch plans:', err);
      setError('Unable to load subscription plans from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSelect = (plan) => {
    if (onSelectPlan) {
      onSelectPlan(plan);
    }
    const regSection = document.getElementById('register');
    if (regSection) {
      regSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="plans" className="relative py-24 bg-[#111111] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#E8472A]/5 blur-[140px] pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
            <span className="text-sm font-semibold tracking-widest text-[#E8472A] uppercase font-display">
              Training Packages
            </span>
            <span className="w-6 h-0.5 bg-[#E8472A]"></span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-wide uppercase">
            COACHING <span className="text-[#E8472A]">SUBSCRIPTION PLANS</span>
          </h2>
          <p className="mt-4 text-gray-400 font-body text-base max-w-xl mx-auto">
            Select the specialized personal training program and coaching duration that aligns with your fitness goals.
          </p>
        </div>

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-[#1A1A1A] rounded-2xl p-6 border border-white/5 animate-pulse space-y-4"
              >
                <div className="h-6 bg-white/10 rounded w-1/2"></div>
                <div className="h-10 bg-white/10 rounded w-3/4"></div>
                <div className="space-y-2 py-4">
                  <div className="h-4 bg-white/10 rounded"></div>
                  <div className="h-4 bg-white/10 rounded w-5/6"></div>
                  <div className="h-4 bg-white/10 rounded w-4/6"></div>
                </div>
                <div className="h-12 bg-white/10 rounded-full"></div>
              </div>
            ))}
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="max-w-md mx-auto text-center p-8 bg-[#1A1A1A] border border-red-500/30 rounded-2xl">
            <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
            <p className="text-gray-300 text-sm mb-4">{error}</p>
            <button
              onClick={fetchPlans}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8472A] text-white text-sm font-semibold hover:bg-[#D03B20] transition-colors"
            >
              <RefreshCw className="w-4 h-4" /> Retry Loading
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && plans.length === 0 && (
          <div className="text-center py-12 bg-[#1A1A1A] rounded-2xl border border-white/5 p-8 max-w-lg mx-auto">
            <p className="text-gray-400">No active subscription plans found.</p>
          </div>
        )}

        {/* Plans Grid */}
        {!loading && !error && plans.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {plans.map((plan) => {
              const isSelected = selectedPlanId === plan._id;
              const isPopular = plan.isPopular;

              return (
                <div
                  key={plan._id}
                  className={`relative flex flex-col justify-between rounded-2xl p-7 transition-all duration-300 ${
                    isPopular
                      ? 'bg-gradient-to-b from-[#221816] to-[#1A1A1A] border-2 border-[#E8472A] shadow-2xl shadow-[#E8472A]/20 lg:-translate-y-3'
                      : 'bg-[#1A1A1A] border border-white/10 hover:border-white/25 hover:-translate-y-1'
                  } ${isSelected ? 'ring-2 ring-[#E8472A]' : ''}`}
                >
                  {/* Popular Badge */}
                  {isPopular && (
                    <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#E8472A] text-white text-[11px] font-bold uppercase tracking-wider py-1 px-4 rounded-full shadow-md flex items-center gap-1 font-display">
                      <Sparkles className="w-3 h-3" /> Recommended Tier
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="font-display text-2xl font-bold text-white tracking-wide">
                        {plan.name}
                      </h3>
                      <span className="text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1 rounded-full bg-white/10 text-gray-300">
                        {plan.duration}
                      </span>
                    </div>

                    {/* Price */}
                    <div className="my-6">
                      <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold block">
                        Subscription Fee
                      </span>
                      <div className="flex items-baseline gap-1 mt-1">
                        <span className="font-display text-xs text-[#E8472A] font-bold">+PKR</span>
                        <span className="font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                          {plan.price.toLocaleString()}
                        </span>
                        <span className="text-gray-400 text-xs font-medium ml-1">
                          / {plan.duration}
                        </span>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="space-y-3 border-t border-white/10 pt-6 mb-8">
                      {plan.features && plan.features.length > 0 ? (
                        plan.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-sm text-gray-300">
                            <div className="w-4 h-4 rounded-full bg-[#E8472A]/20 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3 text-[#E8472A]" />
                            </div>
                            <span>{feat}</span>
                          </div>
                        ))
                      ) : (
                        <p className="text-xs text-gray-500 italic">Personalized workout programming &amp; guidance included.</p>
                      )}
                    </div>
                  </div>

                  {/* Select Button */}
                  <button
                    onClick={() => handleSelect(plan)}
                    className={`w-full py-3.5 px-6 rounded-full font-display uppercase tracking-wider text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer ${
                      isPopular || isSelected
                        ? 'bg-[#E8472A] text-white hover:bg-[#D03B20] shadow-lg shadow-[#E8472A]/30'
                        : 'border border-[#E8472A] text-white hover:bg-[#E8472A]'
                    }`}
                  >
                    <span>{isSelected ? 'Plan Selected in Form ✓' : 'Select Subscription Plan'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
