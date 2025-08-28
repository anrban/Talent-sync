import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Zap, Target } from 'lucide-react';
import { EnhancedScene3D } from '@/components/three/EnhancedScene3D';

const features = [
  {
    icon: Brain,
    title: 'Smart Matching',
    description: 'AI connects talent with perfect opportunities'
  },
  {
    icon: Zap,
    title: 'Instant Connect',
    description: 'Real-time collaboration and communication'
  },
  {
    icon: Target,
    title: 'Skill Growth',
    description: 'Personalized development recommendations'
  }
];

export const MinimalFeaturesSection: React.FC = () => {
  return (
    <section className="relative py-32 bg-card overflow-hidden">
      {/* Dark contrast background */}
      <div className="absolute inset-0 bg-gradient-to-br from-card via-card to-muted/20" />
      
      {/* Minimal 3D background */}
      <div className="absolute inset-0 opacity-20">
        <EnhancedScene3D className="w-full h-full" variant="features" />
      </div>

      <div className="relative container mx-auto px-6">
        {/* Minimal heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-display font-bold mb-6">
            Simple.{' '}
            <span className="gradient-trust bg-clip-text text-transparent">
              Powerful.
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to find and build meaningful connections
          </p>
        </motion.div>

        {/* Clean feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto" id="features">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group text-center"
            >
              {/* Minimal icon */}
              <div className="relative mb-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent p-4 mx-auto group-hover:scale-110 transition-transform duration-500 shadow-trust">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
              </div>
              
              <h3 className="text-2xl font-display font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
                {feature.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};