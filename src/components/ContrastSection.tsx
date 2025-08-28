import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Check, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const plans = [
  {
    name: 'Student',
    price: 'Free',
    description: 'Perfect for students starting their journey',
    features: [
      'Access to startup opportunities',
      'Basic profile creation',
      'Direct messaging',
      'Community access'
    ],
    popular: false
  },
  {
    name: 'Startup',
    price: '$49',
    period: '/month',
    description: 'For growing startups seeking talent',
    features: [
      'Post unlimited opportunities',
      'Advanced candidate filtering',
      'Priority support',
      'Analytics dashboard',
      'Team collaboration tools'
    ],
    popular: true
  }
];

export const ContrastSection: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleGetStarted = (planType: string) => {
    if (user) {
      navigate('/dashboard');
    } else {
      // Navigate to auth with plan selection
      navigate('/auth', { state: { selectedPlan: planType } });
    }
  };
  return (
    <section id="pricing" className="relative py-32 bg-gradient-to-br from-primary via-primary to-accent text-white overflow-hidden">
      {/* Unique contrast background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/90 to-accent/90" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-6 text-center">
        {/* Pricing header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Choose Your Path
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Start free as a student or unlock full potential as a startup
          </p>
        </motion.div>

        {/* Simple pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className={`relative p-8 rounded-3xl backdrop-blur-sm border-2 transition-all duration-500 hover:-translate-y-2 ${
                plan.popular 
                  ? 'border-white bg-white/20 shadow-2xl' 
                  : 'border-white/30 bg-white/10'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-accent px-4 py-1 rounded-full text-sm font-semibold flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Popular
                  </div>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-2xl font-display font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold mb-2">
                  {plan.price}
                  {plan.period && <span className="text-lg text-white/70">{plan.period}</span>}
                </div>
                <p className="text-white/80">{plan.description}</p>
              </div>

              <ul className="space-y-4 mb-8 text-left">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-white/90">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button 
                variant={plan.popular ? "secondary" : "outline"} 
                size="lg" 
                className="w-full"
                onClick={() => handleGetStarted(plan.name.toLowerCase())}
              >
                {user ? 'Go to Dashboard' : 'Get Started'}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Simple testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <blockquote className="text-xl italic text-white/90 mb-4 max-w-2xl mx-auto">
            "TalentSync connected me with the perfect startup opportunity. 
            The process was seamless and the match was spot-on."
          </blockquote>
          <cite className="text-white/70">— Sarah Chen, Full-Stack Developer</cite>
        </motion.div>
      </div>
    </section>
  );
};