
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { SUBSCRIPTION_PLANS } from '../constants';
import { SubscriptionPlan } from '../types';

interface LandingPageProps {
  onNavigateToLogin: () => void;
}

const HeroSection: React.FC<{ onStartWatching: () => void }> = ({ onStartWatching }) => (
  <section className="relative h-screen flex items-center justify-center text-center text-white bg-cover bg-center" style={{ backgroundImage: "url('https://picsum.photos/id/10/1920/1080')" }}>
    <div className="absolute inset-0 bg-black bg-opacity-60" />
    <div className="relative z-10 p-4">
      <h2 className="text-4xl md:text-6xl font-extrabold mb-4 leading-tight">Stream Anytime, Anywhere.</h2>
      <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">Join today. Cancel anytime.</p>
      <button onClick={onStartWatching} className="bg-brand-red text-white font-bold text-lg px-8 py-4 rounded-md hover:bg-red-700 transition duration-300">
        Start Watching
      </button>
    </div>
  </section>
);

const FeaturesSection: React.FC = () => (
  <section className="py-20 bg-black">
    <div className="container mx-auto px-4 grid md:grid-cols-3 gap-12 text-center">
      <div className="feature-item">
        <h3 className="text-2xl font-bold mb-2">Watch Anywhere</h3>
        <p className="text-gray-400">Stream on your phone, tablet, laptop, and TV without paying more.</p>
      </div>
      <div className="feature-item">
        <h3 className="text-2xl font-bold mb-2">Download Offline</h3>
        <p className="text-gray-400">Save your favorites easily and always have something to watch.</p>
      </div>
      <div className="feature-item">
        <h3 className="text-2xl font-bold mb-2">Cancel Anytime</h3>
        <p className="text-gray-400">No contracts, no cancellation fees, no commitment.</p>
      </div>
    </div>
  </section>
);

const PricingCard: React.FC<{ plan: SubscriptionPlan, onSubscribe: () => void }> = ({ plan, onSubscribe }) => (
  <div className={`border-2 ${plan.isPopular ? 'border-brand-red' : 'border-brand-gray'} rounded-lg p-8 flex flex-col relative`}>
    {plan.isPopular && <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-red text-white text-xs font-bold px-3 py-1 rounded-full">MOST POPULAR</div>}
    <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
    <p className="text-4xl font-extrabold mb-6">{plan.price}</p>
    <ul className="flex-grow space-y-3 text-gray-300 mb-8">
      {plan.features.map((feature, index) => (
        <li key={index} className="flex items-center">
            <span className="text-brand-red mr-2">✔</span> {feature}
        </li>
      ))}
    </ul>
    <button onClick={onSubscribe} className={`${plan.isPopular ? 'bg-brand-red hover:bg-red-700' : 'bg-brand-gray hover:bg-gray-600'} text-white font-bold w-full py-3 rounded-md transition`}>
      Subscribe Now
    </button>
  </div>
);

const PricingSection: React.FC<{ onSubscribe: () => void }> = ({ onSubscribe }) => (
  <section className="py-20 bg-brand-black">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-10">Choose Your Plan</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {SUBSCRIPTION_PLANS.map(plan => <PricingCard key={plan.name} plan={plan} onSubscribe={onSubscribe} />)}
      </div>
    </div>
  </section>
);

const LandingPage: React.FC<LandingPageProps> = ({ onNavigateToLogin }) => {
  return (
    <div>
      <Header onNavigateToLogin={onNavigateToLogin} />
      <HeroSection onStartWatching={onNavigateToLogin} />
      <FeaturesSection />
      <PricingSection onSubscribe={onNavigateToLogin} />
      <Footer />
    </div>
  );
};

export default LandingPage;
