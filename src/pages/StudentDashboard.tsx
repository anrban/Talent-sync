import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { OpportunityDetailsModal } from '@/components/dashboard/OpportunityDetailsModal';
import { ApplicationModal } from '@/components/dashboard/ApplicationModal';
import { FilterModal } from '@/components/dashboard/FilterModal';
import { 
  Search, 
  BookOpen, 
  Briefcase, 
  Calendar, 
  User, 
  Settings,
  Star,
  MapPin,
  Clock,
  Filter,
  MessageSquare,
  Bell,
  LogOut,
  Home
} from 'lucide-react';

export default function StudentDashboard() {
  const { profile, signOut } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApplicationModal, setShowApplicationModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (cardsRef.current) {
      cardsRef.current.classList.add('animate-fade-in');
    }
  }, []);

  const handleLearnMore = (opportunity) => {
    setSelectedOpportunity(opportunity);
    setShowDetailsModal(true);
  };

  const handleApplyNow = (opportunity) => {
    setSelectedOpportunity(opportunity);
    setShowApplicationModal(true);
  };

  const mockOpportunities = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      company: "TechCorp",
      type: "Internship",
      location: "Remote",
      duration: "3 months",
      skills: ["React", "TypeScript", "Tailwind"],
      rating: 4.8,
      applications: 45
    },
    {
      id: 2,
      title: "Marketing Assistant",
      company: "StartupXYZ",
      type: "Part-time",
      location: "New York",
      duration: "6 months",
      skills: ["Social Media", "Analytics", "Content Creation"],
      rating: 4.6,
      applications: 23
    },
    {
      id: 3,
      title: "Data Science Project",
      company: "DataFlow",
      type: "Project",
      location: "San Francisco",
      duration: "2 months",
      skills: ["Python", "Machine Learning", "SQL"],
      rating: 4.9,
      applications: 67
    }
  ];

  const mockApplications = [
    {
      id: 1,
      position: "Frontend Developer Intern",
      company: "TechCorp",
      status: "Under Review",
      appliedDate: "2024-01-15",
      statusColor: "bg-yellow-500"
    },
    {
      id: 2,
      position: "Marketing Assistant",
      company: "StartupXYZ", 
      status: "Interview Scheduled",
      appliedDate: "2024-01-10",
      statusColor: "bg-blue-500"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-heading font-bold">Student Dashboard</h1>
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm" className="gap-2">
                  <Home className="h-4 w-4" />
                  Home
                </Button>
              </Link>
              <Button variant="ghost" size="sm">
                <Bell className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <MessageSquare className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={profile?.avatar_url || ''} />
                  <AvatarFallback>{profile?.full_name?.charAt(0) || 'S'}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">{profile?.full_name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={signOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="opportunities" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="opportunities" className="gap-2">
              <Briefcase className="h-4 w-4" />
              Opportunities
            </TabsTrigger>
            <TabsTrigger value="applications" className="gap-2">
              <Calendar className="h-4 w-4" />
              My Applications
            </TabsTrigger>
            <TabsTrigger value="learning" className="gap-2">
              <BookOpen className="h-4 w-4" />
              Learning Path
            </TabsTrigger>
            <TabsTrigger value="profile" className="gap-2">
              <User className="h-4 w-4" />
              Profile
            </TabsTrigger>
          </TabsList>

          {/* Opportunities Tab */}
          <TabsContent value="opportunities" className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search opportunities..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" className="gap-2" onClick={() => setShowFilterModal(true)}>
                <Filter className="h-4 w-4" />
                Filters
              </Button>
            </div>

            <div ref={cardsRef} className="grid gap-6">
              {mockOpportunities.map((opportunity) => (
                <Card key={opportunity.id} className="glass-card hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                        <CardDescription className="text-base">
                          {opportunity.company} • {opportunity.type}
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm font-medium">{opportunity.rating}</span>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {opportunity.location}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {opportunity.duration}
                      </div>
                      <div>{opportunity.applications} applicants</div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {opportunity.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <Button variant="outline" onClick={() => handleLearnMore(opportunity)}>Learn More</Button>
                      <Button onClick={() => handleApplyNow(opportunity)}>Apply Now</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Applications Tab */}
          <TabsContent value="applications" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>My Applications</CardTitle>
                <CardDescription>Track your application status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {mockApplications.map((app) => (
                    <div key={app.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="space-y-1">
                        <h3 className="font-medium">{app.position}</h3>
                        <p className="text-sm text-muted-foreground">{app.company}</p>
                        <p className="text-xs text-muted-foreground">Applied on {app.appliedDate}</p>
                      </div>
                      <Badge className={`${app.statusColor} text-white`}>
                        {app.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Learning Path Tab */}
          <TabsContent value="learning" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Recommended Learning Path</CardTitle>
                <CardDescription>Skill development based on your interests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-4 border rounded-lg">
                    <h3 className="font-medium">Frontend Development Fundamentals</h3>
                    <p className="text-sm text-muted-foreground mt-1">Master React, TypeScript, and modern web development</p>
                    <div className="flex items-center justify-between mt-3">
                      <div className="w-full bg-muted rounded-full h-2 mr-4">
                        <div className="bg-primary h-2 rounded-full" style={{ width: '65%' }}></div>
                      </div>
                      <span className="text-sm text-muted-foreground">65%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Manage your account and preferences</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-20 w-20">
                    <AvatarImage src={profile?.avatar_url || ''} />
                    <AvatarFallback className="text-lg">{profile?.full_name?.charAt(0) || 'S'}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <h3 className="text-lg font-medium">{profile?.full_name}</h3>
                    <p className="text-muted-foreground">{profile?.email}</p>
                    <Badge variant="secondary">{profile?.role}</Badge>
                    <Badge variant="outline">{profile?.plan} Plan</Badge>
                  </div>
                </div>
                <Button variant="outline" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Modals */}
        <OpportunityDetailsModal
          opportunity={selectedOpportunity}
          open={showDetailsModal}
          onOpenChange={setShowDetailsModal}
          onApply={handleApplyNow}
        />
        <ApplicationModal
          opportunity={selectedOpportunity}
          open={showApplicationModal}
          onOpenChange={setShowApplicationModal}
        />
        <FilterModal
          open={showFilterModal}
          onOpenChange={setShowFilterModal}
          type="opportunities"
          onFiltersApplied={() => {}}
        />
      </div>
    </div>
  );
}