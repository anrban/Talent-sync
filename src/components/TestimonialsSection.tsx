import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Quote, Star } from "lucide-react";

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Computer Science Student",
      university: "Stanford University",
      avatar: "",
      rating: 5,
      text: "TalentSync connected me with an amazing startup where I learned more in 3 months than in my entire sophomore year. The mentorship was incredible!",
      company: "TechFlow"
    },
    {
      name: "Marcus Rodriguez",
      role: "Startup Founder",
      university: "CEO, DataVision",
      avatar: "",
      rating: 5,
      text: "Finding talented students was always a challenge. TalentSync's AI matching brought us exactly the right candidates with the perfect skill set.",
      company: "DataVision"
    },
    {
      name: "Emily Wang",
      role: "Business Student",
      university: "UC Berkeley",
      avatar: "",
      rating: 5,
      text: "The free plan gave me everything I needed to land my dream internship. The platform is intuitive and the opportunities are genuine.",
      company: "GrowthLab"
    },
    {
      name: "David Kim",
      role: "CTO",
      university: "InnovateCorp",
      avatar: "",
      rating: 5,
      text: "We've hired 5 amazing interns through TalentSync. The quality of candidates and the efficiency of the process is unmatched.",
      company: "InnovateCorp"
    },
    {
      name: "Lisa Thompson",
      role: "Design Student",
      university: "RISD",
      avatar: "",
      rating: 5,
      text: "Not only did I find an internship, but I also discovered a community of peers and mentors who genuinely care about my growth.",
      company: "DesignForward"
    },
    {
      name: "Alex Johnson",
      role: "Startup Founder",
      university: "CEO, CloudNext",
      avatar: "",
      rating: 5,
      text: "The premium features helped us scale our recruitment. We found our lead developer through TalentSync - now she's full-time!",
      company: "CloudNext"
    }
  ];

  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/30 via-background to-muted/30" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,hsl(var(--primary))_0%,transparent_50%)] opacity-[0.03]" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-20 space-y-6">
          <Badge variant="outline" className="px-4 py-2 text-sm font-medium border-primary/20">
            Success Stories
          </Badge>
          <div className="space-y-4">
            <h2 className="text-5xl md:text-6xl font-heading font-bold tracking-tight">
              Trusted by Thousands
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Real stories from students and startups who found their perfect match
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="glass-card border-0 bg-background/40 backdrop-blur-sm hover:bg-background/60 transition-all duration-500 hover:scale-[1.02] hover:shadow-xl group">
              <CardContent className="p-8 space-y-6">
                {/* Quote Icon */}
                <div className="flex justify-between items-start">
                  <Quote className="h-8 w-8 text-primary/20 group-hover:text-primary/40 transition-colors" />
                  <div className="flex items-center gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="text-muted-foreground leading-relaxed text-sm">
                  "{testimonial.text}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                  <Avatar className="h-12 w-12 border-2 border-primary/10">
                    <AvatarImage src={testimonial.avatar} />
                    <AvatarFallback className="bg-primary/10 text-primary font-medium">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="space-y-1">
                    <h4 className="font-semibold text-sm">{testimonial.name}</h4>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                    <p className="text-xs text-primary font-medium">{testimonial.university}</p>
                  </div>
                </div>

                {/* Company Badge */}
                <div className="flex justify-end">
                  <Badge variant="secondary" className="text-xs">
                    {testimonial.company}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20 space-y-4">
          <h3 className="text-2xl font-heading font-semibold">
            Ready to write your success story?
          </h3>
          <p className="text-muted-foreground">
            Join thousands of students and startups who found their perfect match
          </p>
        </div>
      </div>
    </section>
  );
};