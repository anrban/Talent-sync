import React from 'react';
import { motion } from 'framer-motion';
import { Brain, MessageSquare, Trophy, Users, Zap, Target } from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Matching',
    description: 'Advanced algorithms analyze skills, interests, and preferences to create perfect matches between students and opportunities.',
    gradient: 'from-primary to-primary-glow',
    color: 'text-primary'
  },
  {
    icon: MessageSquare,
    title: 'Real-Time Collaboration',
    description: 'Instant messaging and video calls to connect with startups, discuss projects, and collaborate seamlessly.',
    gradient: 'from-accent to-accent-glow',
    color: 'text-accent'
  },
  {
    icon: Trophy,
    title: 'Achievement System',
    description: 'Earn XP, unlock badges, and level up your profile as you complete projects and build your reputation.',
    gradient: 'from-primary via-accent to-primary',
    color: 'text-primary'
  },
  {
    icon: Users,
    title: 'Trusted Network',
    description: 'Join a vetted community of students, entrepreneurs, and mentors all working together to innovate.',
    gradient: 'from-accent to-primary',
    color: 'text-accent'
  },
  {
    icon: Zap,
    title: 'Instant Notifications',
    description: 'Stay updated with real-time notifications about new matches, messages, and opportunities.',
    gradient: 'from-primary-glow to-accent-glow',
    color: 'text-primary'
  },
  {
    icon: Target,
    title: 'Skill Development',
    description: 'Get personalized recommendations on which skills to develop based on your dream opportunities.',
    gradient: 'from-accent-glow to-primary',
    color: 'text-accent'
  }
];

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="relative py-32 overflow-hidden">
      {/* Background with depth */}
      <div className="absolute inset-0 bg-muted/20" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass mb-8 border border-primary/20"
          >
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">
              Trusted by 10,000+ students & 500+ startups
            </span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 leading-tight">
            Built for
            <span className="gradient-trust bg-clip-text text-transparent"> Trust </span>
            &
            <span className="gradient-trust bg-clip-text text-transparent"> Growth</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto font-medium leading-relaxed">
            Every feature is designed to build authentic connections and accelerate career growth 
            through meaningful startup collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative"
            >
              {/* Enhanced card with better depth */}
              <div className="relative h-full p-8 rounded-3xl glass border border-border/50 hover:border-primary/20 transition-all duration-500 hover:-translate-y-2">
                {/* Animated background gradient */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500`} />
                
                {/* Enhanced icon container */}
                <div className="relative mb-8">
                  <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.gradient} p-5 mb-6 group-hover:scale-110 transition-all duration-500 shadow-trust`}>
                    <feature.icon className="w-10 h-10 text-white" />
                    
                    {/* Glow effect */}
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500`} />
                  </div>
                  
                  {/* Floating particles effect */}
                  <div className="absolute -top-2 -right-2 w-3 h-3 rounded-full bg-primary/30 group-hover:animate-ping" />
                  <div className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-accent/40 group-hover:animate-ping animation-delay-300" />
                </div>
                
                <div className="relative z-10">
                  <h3 className={`text-xl font-display font-semibold mb-4 group-hover:${feature.color} transition-colors duration-300`}>
                    {feature.title}
                  </h3>
                  
                  <p className="text-muted-foreground leading-relaxed font-medium">
                    {feature.description}
                  </p>
                </div>

                {/* Enhanced hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-3xl bg-gradient-to-r from-primary to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Enhanced stats section with better visual hierarchy */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-24 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: '10K+', label: 'Active Students', icon: '👥' },
              { value: '500+', label: 'Startup Partners', icon: '🚀' },
              { value: '95%', label: 'Match Success', icon: '🎯' },
              { value: '24/7', label: 'Support', icon: '💬' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.5 + index * 0.1 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-display font-bold text-primary mb-1 group-hover:text-accent transition-colors duration-300">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};