import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Zap, Crown, Building } from "lucide-react";

export const PricingSection = () => {
  const plans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for students getting started",
      icon: <Zap className="h-6 w-6" />,
      popular: false,
      features: [
        "Browse all opportunities",
        "Basic profile creation",
        "Apply to up to 5 positions/month",
        "Community access",
        "Email support",
        "Basic matching algorithm"
      ],
      cta: "Get Started Free",
      target: "students"
    },
    {
      name: "Premium",
      price: "$19",
      period: "per month",
      description: "Advanced features for serious job seekers",
      icon: <Crown className="h-6 w-6" />,
      popular: true,
      features: [
        "Everything in Free",
        "Unlimited applications",
        "Priority matching",
        "Advanced profile analytics",
        "Direct messaging with startups",
        "Resume optimization tools",
        "Interview preparation resources",
        "Priority support"
      ],
      cta: "Start Premium",
      target: "both"
    },
    {
      name: "Enterprise",
      price: "$99",
      period: "per month",
      description: "Complete solution for growing startups",
      icon: <Building className="h-6 w-6" />,
      popular: false,
      features: [
        "Everything in Premium",
        "Unlimited job postings",
        "Advanced candidate filtering",
        "Team collaboration tools",
        "Custom branding",
        "API access",
        "Dedicated account manager",
        "Custom integrations",
        "Analytics dashboard"
      ],
      cta: "Contact Sales",
      target: "startups"
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_25%,hsl(var(--primary))_0%,transparent_50%)] opacity-[0.05]" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20 space-y-6">
          <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20">
            Simple Pricing
          </Badge>
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-heading font-bold tracking-tight">
              Choose Your Plan
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Start free, upgrade when you're ready to unlock your full potential
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card 
              key={index} 
              className={`glass-card relative transition-all duration-500 hover:scale-[1.02] hover:shadow-xl group ${
                plan.popular 
                  ? 'border-primary/50 bg-gradient-to-b from-primary/5 to-background/80' 
                  : 'border-0 bg-background/40 backdrop-blur-sm hover:bg-background/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <Badge className="px-4 py-1 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                </div>
              )}

              <CardHeader className="pb-8 pt-12">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    plan.popular 
                      ? 'bg-primary/20 border border-primary/30' 
                      : 'bg-primary/10 border border-primary/20'
                  } group-hover:scale-110 transition-transform duration-300`}>
                    {plan.icon}
                  </div>
                  {plan.target === 'students' && (
                    <Badge variant="outline" className="text-xs">For Students</Badge>
                  )}
                  {plan.target === 'startups' && (
                    <Badge variant="outline" className="text-xs">For Startups</Badge>
                  )}
                </div>
                
                <CardTitle className="text-2xl font-heading">{plan.name}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {plan.description}
                </CardDescription>
                
                <div className="flex items-baseline gap-2 mt-6">
                  <span className="text-4xl font-bold font-heading">{plan.price}</span>
                  <span className="text-muted-foreground text-sm">/{plan.period}</span>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-4">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button 
                  className={`w-full mt-8 ${
                    plan.popular 
                      ? 'bg-primary hover:bg-primary/90' 
                      : ''
                  }`}
                  variant={plan.popular ? 'default' : 'outline'}
                  size="lg"
                >
                  {plan.cta}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ or Additional Info */}
        <div className="text-center mt-20 space-y-4">
          <h3 className="text-xl font-heading font-semibold">
            Questions about pricing?
          </h3>
          <p className="text-muted-foreground">
            Contact our team for custom solutions or enterprise pricing
          </p>
          <Button variant="ghost" className="mt-4">
            Contact Support
          </Button>
        </div>
      </div>
    </section>
  );
};