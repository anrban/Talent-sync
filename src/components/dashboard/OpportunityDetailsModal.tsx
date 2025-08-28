import { useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, MapPin, Clock, Users, Building, DollarSign, Calendar } from 'lucide-react';

interface Opportunity {
  id: number;
  title: string;
  company: string;
  type: string;
  location: string;
  duration: string;
  skills: string[];
  rating: number;
  applications: number;
}

interface OpportunityDetailsModalProps {
  opportunity: Opportunity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onApply: (opportunity: Opportunity) => void;
}

export function OpportunityDetailsModal({ opportunity, open, onOpenChange, onApply }: OpportunityDetailsModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Simple fade-in animation with CSS classes
    if (open && contentRef.current) {
      contentRef.current.classList.add('animate-fade-in');
    }
  }, [open]);

  if (!opportunity) return null;

  const mockDetails = {
    description: "We're looking for a passionate Frontend Developer to join our growing team. You'll work on cutting-edge web applications using modern technologies and frameworks. This is a great opportunity to gain hands-on experience in a fast-paced startup environment.",
    requirements: [
      "Currently pursuing or recently completed degree in Computer Science or related field",
      "Strong foundation in HTML, CSS, and JavaScript",
      "Experience with React and TypeScript",
      "Familiarity with modern development tools and workflows",
      "Strong problem-solving skills and attention to detail"
    ],
    responsibilities: [
      "Develop and maintain user-facing web applications",
      "Collaborate with designers to implement responsive designs",
      "Write clean, maintainable, and well-documented code",
      "Participate in code reviews and team meetings",
      "Contribute to improving development processes"
    ],
    benefits: [
      "Competitive compensation",
      "Flexible working hours",
      "Remote work options",
      "Mentorship from senior developers",
      "Learning and development budget"
    ],
    postedDate: "2024-01-15",
    deadline: "2024-02-15",
    salary: "$20-25/hour"
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Job Details</DialogTitle>
        </DialogHeader>
        
        <div ref={contentRef} className="space-y-6">
          {/* Header Section */}
          <div className="p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold">{opportunity.title}</h2>
                <div className="flex items-center gap-2 text-xl text-muted-foreground">
                  <Building className="h-5 w-5" />
                  {opportunity.company}
                </div>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {opportunity.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {opportunity.duration}
                  </div>
                  <Badge variant="secondary">{opportunity.type}</Badge>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{opportunity.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  {opportunity.applications} applicants
                </div>
              </div>
            </div>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <DollarSign className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{mockDetails.salary}</div>
                <div className="text-sm text-muted-foreground">Compensation</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Calendar className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{mockDetails.postedDate}</div>
                <div className="text-sm text-muted-foreground">Posted</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-6 w-6 mx-auto mb-2 text-primary" />
                <div className="font-semibold">{mockDetails.deadline}</div>
                <div className="text-sm text-muted-foreground">Deadline</div>
              </CardContent>
            </Card>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About this Role</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{mockDetails.description}</p>
            </CardContent>
          </Card>

          {/* Requirements */}
          <Card>
            <CardHeader>
              <CardTitle>Requirements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {mockDetails.requirements.map((req, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{req}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Responsibilities */}
          <Card>
            <CardHeader>
              <CardTitle>Responsibilities</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {mockDetails.responsibilities.map((resp, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{resp}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Required Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {opportunity.skills.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="secondary"
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Benefits */}
          <Card>
            <CardHeader>
              <CardTitle>What We Offer</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {mockDetails.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Apply Section */}
          <div className="flex gap-4 p-6 bg-muted/50 rounded-lg">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Close
            </Button>
            <Button onClick={() => onApply(opportunity)} className="flex-1" size="lg">
              Apply for this Position
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}