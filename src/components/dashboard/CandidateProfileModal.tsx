import { useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Star, MapPin, Mail, Phone, GraduationCap, Briefcase } from 'lucide-react';

interface Candidate {
  id: number;
  name: string;
  major: string;
  university: string;
  skills: string[];
  rating: number;
  experience: string;
  available: boolean;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  projects?: Array<{
    name: string;
    description: string;
    technologies: string[];
  }>;
}

interface CandidateProfileModalProps {
  candidate: Candidate | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onContact: (candidate: Candidate) => void;
}

export function CandidateProfileModal({ candidate, open, onOpenChange, onContact }: CandidateProfileModalProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && contentRef.current) {
      contentRef.current.classList.add('animate-fade-in');
    }
  }, [open]);

  if (!candidate) return null;

  const mockExtendedData = {
    email: 'candidate@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    bio: 'Passionate developer with a strong foundation in modern web technologies and a keen interest in creating user-centric applications.',
    projects: [
      {
        name: 'E-commerce Platform',
        description: 'Full-stack web application built with React and Node.js',
        technologies: ['React', 'Node.js', 'MongoDB']
      },
      {
        name: 'Task Management App',
        description: 'Mobile-first application for team productivity',
        technologies: ['React Native', 'Firebase', 'TypeScript']
      }
    ]
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Candidate Profile</DialogTitle>
        </DialogHeader>
        
        <div ref={contentRef} className="space-y-6">
          {/* Header Section */}
          <div className="flex items-start gap-6 p-6 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg">
            <Avatar className="h-24 w-24">
              <AvatarFallback className="text-2xl">
                {candidate.name.split(' ').map(n => n[0]).join('')}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-2">
              <h2 className="text-3xl font-bold">{candidate.name}</h2>
              <p className="text-xl text-muted-foreground">{candidate.major}</p>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <GraduationCap className="h-4 w-4" />
                  {candidate.university}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {mockExtendedData.location}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{candidate.rating}</span>
                </div>
                <Badge variant={candidate.available ? "default" : "secondary"}>
                  {candidate.available ? "Available" : "Busy"}
                </Badge>
              </div>
            </div>
            <Button 
              onClick={() => onContact(candidate)} 
              disabled={!candidate.available}
              size="lg"
            >
              Contact Candidate
            </Button>
          </div>

          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span>{mockExtendedData.email}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{mockExtendedData.phone}</span>
              </div>
            </CardContent>
          </Card>

          {/* About Section */}
          <Card>
            <CardHeader>
              <CardTitle>About</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{mockExtendedData.bio}</p>
            </CardContent>
          </Card>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills & Technologies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill, index) => (
                  <Badge 
                    key={skill} 
                    variant="secondary"
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Experience */}
          <Card>
            <CardHeader>
              <CardTitle>Experience</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-muted-foreground" />
                <span>{candidate.experience}</span>
              </div>
            </CardContent>
          </Card>

          {/* Projects */}
          <Card>
            <CardHeader>
              <CardTitle>Projects</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockExtendedData.projects.map((project, index) => (
                <div key={index} className="border-l-2 border-primary pl-4">
                  <h3 className="font-semibold">{project.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{project.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}