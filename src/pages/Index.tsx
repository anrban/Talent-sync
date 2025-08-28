import { HeroSection } from "@/components/HeroSection";
import { MinimalFeaturesSection } from "@/components/MinimalFeaturesSection";
import { ContrastSection } from "@/components/ContrastSection";
import { Navigation } from "@/components/Navigation";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { User, Briefcase, BookOpen, ArrowRight } from "lucide-react";

const Index = () => {
  const [darkMode, setDarkMode] = useState(false);
  const { user, profile, loading } = useAuth();

  // Initialize theme
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);
    
    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (user && profile) {
    // Authenticated user view
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background/95 to-primary/5">
        <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Welcome Header */}
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Avatar className="h-20 w-20">
                  <AvatarImage src={profile.avatar_url || ''} />
                  <AvatarFallback className="text-2xl">{profile.full_name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
              </div>
              <h1 className="text-4xl font-heading font-bold">Welcome back, {profile.full_name}!</h1>
              <p className="text-xl text-muted-foreground">Ready to continue your journey?</p>
              <div className="flex justify-center gap-2">
                <Badge variant="secondary">{profile.role}</Badge>
                <Badge variant="outline">{profile.plan} Plan</Badge>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="glass-card hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Briefcase className="h-5 w-5" />
                    {profile.role === 'student' ? 'Find Opportunities' : 'Manage Projects'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    {profile.role === 'student' 
                      ? 'Discover internships, projects, and career opportunities tailored to your skills.'
                      : 'Post new opportunities and manage your existing projects and candidates.'
                    }
                  </p>
                  <Link to="/dashboard">
                    <Button className="w-full gap-2 group">
                      Go to Dashboard
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>

              <Card className="glass-card hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile & Settings
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Update your profile, manage preferences, and customize your experience.
                  </p>
                  <Link to="/dashboard">
                    <Button variant="outline" className="w-full gap-2 group">
                      View Profile
                      <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>

            {/* Stats or Recent Activity */}
            <Card className="glass-card">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {profile.role === 'student' ? 'Your Progress' : 'Recent Activity'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl font-bold text-primary">
                      {profile.role === 'student' ? '12' : '8'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {profile.role === 'student' ? 'Applications' : 'Active Posts'}
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">
                      {profile.role === 'student' ? '3' : '24'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {profile.role === 'student' ? 'Interviews' : 'Candidates'}
                    </p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-primary">85%</p>
                    <p className="text-sm text-muted-foreground">
                      {profile.role === 'student' ? 'Profile Complete' : 'Response Rate'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  // Non-authenticated user view (original)
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
      <HeroSection />
      <MinimalFeaturesSection />
      <ContrastSection />
    </div>
  );
};

export default Index;
