import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Zap, Target, Sparkles } from "lucide-react";

export const HowItWorksSection = () => {
  const steps = [
    {
      icon: <Target className="h-6 w-6" />,
      title: "Find Your Match",
      description: "AI-powered matching connects you with perfect opportunities.",
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Apply Instantly",
      description: "One-click applications with smart profile optimization.",
    },
    {
      icon: <Sparkles className="h-6 w-6" />,
      title: "Start Building",
      description: "Begin your journey with mentorship and real projects.",
    },
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20 space-y-6">
          <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20">
            Simple Process
          </Badge>
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-heading font-bold tracking-tight">
              Three Simple Steps
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Transform your career in minutes, not months
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {steps.map((step, index) => (
              <div key={index} className="group relative">
                <Card className="glass-card border-0 bg-background/40 backdrop-blur-sm hover:bg-background/60 transition-all duration-500 group-hover:scale-[1.02] group-hover:shadow-xl">
                  <CardContent className="p-8 text-center space-y-6">
                    <div className="relative">
                      <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary/20 to-primary/10 flex items-center justify-center border border-primary/20 group-hover:scale-110 transition-transform duration-300">
                        {step.icon}
                      </div>
                      <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                        {index + 1}
                      </div>
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="text-xl font-heading font-semibold">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed text-sm">
                        {step.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>

                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-6 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-4 w-4 text-primary/40" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Button size="lg" className="px-8 py-3 text-base">
              Get Started Now
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};