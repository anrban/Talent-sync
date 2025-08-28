import { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CandidateProfileModal } from '@/components/dashboard/CandidateProfileModal';
import { ContactCandidateModal } from '@/components/dashboard/ContactCandidateModal';
import { PostJobModal } from '@/components/dashboard/PostJobModal';
import { FilterModal } from '@/components/dashboard/FilterModal';
import { 
  Search, 
  Users, 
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
  Plus,
  TrendingUp,
  Eye,
  Home
} from 'lucide-react';

export default function StartupDashboard() {
  const { profile, signOut } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [contactCandidate, setContactCandidate] = useState(null);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [showFilterModal, setShowFilterModal] = useState(false);
  const cardsRef = useRef(null);

  useEffect(() => {
    if (cardsRef.current) {
      cardsRef.current.classList.add('animate-fade-in');
    }
  }, []);

  const handleViewProfile = (candidate) => {
    setSelectedCandidate(candidate);
    setShowProfileModal(true);
  };

  const handleContactCandidate = (candidate) => {
    setContactCandidate(candidate);
    setShowContactModal(true);
  };

  const mockCandidates = [
    {
      id: 1,
      name: "Sarah Johnson",
      major: "Computer Science",
      university: "MIT",
      skills: ["React", "Node.js", "Python"],
      rating: 4.9,
      experience: "2 internships",
      available: true
    },
    {
      id: 2,
      name: "Alex Chen", 
      major: "Business Administration",
      university: "Stanford",
      skills: ["Marketing", "Analytics", "Project Management"],
      rating: 4.7,
      experience: "1 internship",
      available: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      major: "Data Science",
      university: "UC Berkeley",
      skills: ["Python", "Machine Learning", "SQL"],
      rating: 4.8,
      experience: "3 projects",
      available: false
    }
  ];

  const mockPositions = [
    {
      id: 1,
      title: "Frontend Developer Intern",
      applicants: 45,
      status: "Active",
      posted: "2024-01-15",
      type: "Internship"
    },
    {
      id: 2,
      title: "Marketing Assistant",
      applicants: 23,
      status: "Draft",
      posted: "2024-01-10",
      type: "Part-time"
    }
  ];

  const mockAnalytics = {
    totalViews: 1247,
    applications: 68,
    interviews: 12,
    hires: 3
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-heading font-bold">Startup Dashboard</h1>
              <p className="text-muted-foreground">{profile?.company_name}</p>
            </div>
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
        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Profile Views</p>
                  <p className="text-2xl font-bold">{mockAnalytics.totalViews}</p>
                </div>
                <Eye className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Applications</p>
                  <p className="text-2xl font-bold">{mockAnalytics.applications}</p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Interviews</p>
                  <p className="text-2xl font-bold">{mockAnalytics.interviews}</p>
                </div>
                <Calendar className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Hires</p>
                  <p className="text-2xl font-bold">{mockAnalytics.hires}</p>
                </div>
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="candidates" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="candidates" className="gap-2">
              <Users className="h-4 w-4" />
              Find Talent
            </TabsTrigger>
            <TabsTrigger value="positions" className="gap-2">
              <Briefcase className="h-4 w-4" />
              My Positions
            </TabsTrigger>
            <TabsTrigger value="interviews" className="gap-2">
              <Calendar className="h-4 w-4" />
              Interviews
            </TabsTrigger>
            <TabsTrigger value="company" className="gap-2">
              <User className="h-4 w-4" />
              Company Profile
            </TabsTrigger>
          </TabsList>

          {/* Find Talent Tab */}
          <TabsContent value="candidates" className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search candidates..."
                    className="pl-10 w-80"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Button variant="outline" className="gap-2" onClick={() => setShowFilterModal(true)}>
                  <Filter className="h-4 w-4" />
                  Filters
                </Button>
              </div>
            </div>

            <div ref={cardsRef} className="grid gap-6">
              {mockCandidates.map((candidate) => (
                <Card key={candidate.id} className="glass-card hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarFallback>{candidate.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{candidate.name}</CardTitle>
                          <CardDescription className="text-base">
                            {candidate.major} • {candidate.university}
                          </CardDescription>
                          <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{candidate.rating}</span>
                            </div>
                            <Badge variant={candidate.available ? "default" : "secondary"}>
                              {candidate.available ? "Available" : "Busy"}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div>{candidate.experience}</div>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {candidate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">{skill}</Badge>
                      ))}
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <Button variant="outline" onClick={() => handleViewProfile(candidate)}>View Profile</Button>
                      <Button disabled={!candidate.available} onClick={() => handleContactCandidate(candidate)}>
                        {candidate.available ? "Contact" : "Unavailable"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Positions Tab */}
          <TabsContent value="positions" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Job Positions</h2>
              <Button className="gap-2" onClick={() => setShowPostJobModal(true)}>
                <Plus className="h-4 w-4" />
                Post New Position
              </Button>
            </div>

            <div className="space-y-4">
              {mockPositions.map((position) => (
                <Card key={position.id} className="glass-card">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="space-y-2">
                        <h3 className="text-lg font-medium">{position.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{position.applicants} applicants</span>
                          <span>Posted on {position.posted}</span>
                          <Badge variant={position.status === 'Active' ? 'default' : 'secondary'}>
                            {position.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="outline" size="sm">Edit</Button>
                        <Button size="sm">View Applications</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Interviews Tab */}
          <TabsContent value="interviews" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Upcoming Interviews</CardTitle>
                <CardDescription>Manage your interview schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center py-8 text-muted-foreground">
                  <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
                  <p>No interviews scheduled</p>
                  <p className="text-sm">Interviews will appear here once scheduled</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Company Profile Tab */}
          <TabsContent value="company" className="space-y-6">
            <Card className="glass-card">
              <CardHeader>
                <CardTitle>Company Profile</CardTitle>
                <CardDescription>Manage your company information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-medium">{profile?.company_name}</h3>
                    <p className="text-muted-foreground">{profile?.email}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary">{profile?.role}</Badge>
                    <Badge variant="outline">{profile?.plan} Plan</Badge>
                  </div>
                  {profile?.bio && (
                    <div>
                      <h4 className="font-medium mb-2">About</h4>
                      <p className="text-muted-foreground">{profile.bio}</p>
                    </div>
                  )}
                </div>
                <Button variant="outline" className="gap-2">
                  <Settings className="h-4 w-4" />
                  Edit Company Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Modals */}
        <CandidateProfileModal
          candidate={selectedCandidate}
          open={showProfileModal}
          onOpenChange={setShowProfileModal}
          onContact={handleContactCandidate}
        />
        <ContactCandidateModal
          candidate={contactCandidate}
          open={showContactModal}
          onOpenChange={setShowContactModal}
        />
        <PostJobModal
          open={showPostJobModal}
          onOpenChange={setShowPostJobModal}
          onJobPosted={() => {}}
        />
        <FilterModal
          open={showFilterModal}
          onOpenChange={setShowFilterModal}
          type="candidates"
          onFiltersApplied={() => {}}
        />
      </div>
    </div>
  );
}