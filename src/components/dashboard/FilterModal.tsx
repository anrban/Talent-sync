import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Filter, X } from 'lucide-react';

interface FilterModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  type: 'candidates' | 'opportunities';
  onFiltersApplied: (filters: any) => void;
}

export function FilterModal({ open, onOpenChange, type, onFiltersApplied }: FilterModalProps) {
  const [filters, setFilters] = useState({
    location: '',
    type: '',
    skills: [] as string[],
    experience: '',
    rating: [0],
    availability: '',
    salary: '',
    university: '',
    major: ''
  });
  const contentRef = useRef<HTMLDivElement>(null);

  const skillOptions = [
    'React', 'TypeScript', 'JavaScript', 'Python', 'Node.js', 'CSS', 'HTML',
    'Machine Learning', 'Data Science', 'Marketing', 'Design', 'Project Management',
    'SQL', 'MongoDB', 'Firebase', 'Git', 'Docker', 'AWS'
  ];

  useEffect(() => {
    if (open && contentRef.current) {
      contentRef.current.classList.add('animate-fade-in');
    }
  }, [open]);

  const handleSkillToggle = (skill: string) => {
    setFilters(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleApply = () => {
    onFiltersApplied(filters);
    onOpenChange(false);
  };

  const handleClear = () => {
    setFilters({
      location: '',
      type: '',
      skills: [],
      experience: '',
      rating: [0],
      availability: '',
      salary: '',
      university: '',
      major: ''
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Filter {type === 'candidates' ? 'Candidates' : 'Opportunities'}
          </DialogTitle>
        </DialogHeader>
        
        <div ref={contentRef} className="space-y-6">
          {/* Location */}
          <div className="filter-section space-y-2">
            <Label htmlFor="location">Location</Label>
            <Input
              id="location"
              placeholder="City, State or Remote"
              value={filters.location}
              onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
            />
          </div>

          {/* Type */}
          <div className="filter-section space-y-2">
            <Label htmlFor="type">{type === 'candidates' ? 'Student Type' : 'Job Type'}</Label>
            <Select value={filters.type} onValueChange={(value) => setFilters(prev => ({ ...prev, type: value }))}>
              <SelectTrigger>
                <SelectValue placeholder={`Select ${type === 'candidates' ? 'student type' : 'job type'}`} />
              </SelectTrigger>
              <SelectContent>
                {type === 'candidates' ? (
                  <>
                    <SelectItem value="undergraduate">Undergraduate</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                    <SelectItem value="recent-graduate">Recent Graduate</SelectItem>
                  </>
                ) : (
                  <>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="freelance">Freelance</SelectItem>
                  </>
                )}
              </SelectContent>
            </Select>
          </div>

          {/* University & Major (for candidates only) */}
          {type === 'candidates' && (
            <div className="filter-section grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="university">University</Label>
                <Input
                  id="university"
                  placeholder="e.g., MIT, Stanford"
                  value={filters.university}
                  onChange={(e) => setFilters(prev => ({ ...prev, university: e.target.value }))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="major">Major</Label>
                <Input
                  id="major"
                  placeholder="e.g., Computer Science"
                  value={filters.major}
                  onChange={(e) => setFilters(prev => ({ ...prev, major: e.target.value }))}
                />
              </div>
            </div>
          )}

          {/* Experience */}
          <div className="filter-section space-y-2">
            <Label htmlFor="experience">Experience Level</Label>
            <Select value={filters.experience} onValueChange={(value) => setFilters(prev => ({ ...prev, experience: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Select experience level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no-experience">No Experience</SelectItem>
                <SelectItem value="some-internships">Some Internships</SelectItem>
                <SelectItem value="multiple-internships">Multiple Internships</SelectItem>
                <SelectItem value="professional">Professional Experience</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Rating */}
          <div className="filter-section space-y-2">
            <Label htmlFor="rating">Minimum Rating: {filters.rating[0]}</Label>
            <Slider
              value={filters.rating}
              onValueChange={(value) => setFilters(prev => ({ ...prev, rating: value }))}
              max={5}
              min={0}
              step={0.1}
              className="w-full"
            />
          </div>

          {/* Availability (for candidates) */}
          {type === 'candidates' && (
            <div className="filter-section space-y-2">
              <Label htmlFor="availability">Availability</Label>
              <Select value={filters.availability} onValueChange={(value) => setFilters(prev => ({ ...prev, availability: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="busy">Busy</SelectItem>
                  <SelectItem value="any">Any</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Salary (for opportunities) */}
          {type === 'opportunities' && (
            <div className="filter-section space-y-2">
              <Label htmlFor="salary">Salary Range</Label>
              <Select value={filters.salary} onValueChange={(value) => setFilters(prev => ({ ...prev, salary: value }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select salary range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unpaid">Unpaid</SelectItem>
                  <SelectItem value="under-15">Under $15/hour</SelectItem>
                  <SelectItem value="15-25">$15-25/hour</SelectItem>
                  <SelectItem value="25-40">$25-40/hour</SelectItem>
                  <SelectItem value="40+">$40+/hour</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {/* Skills */}
          <div className="filter-section space-y-3">
            <Label>Required Skills</Label>
            <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto p-2 border rounded">
              {skillOptions.map((skill) => (
                <div key={skill} className="flex items-center space-x-2">
                  <Checkbox
                    id={skill}
                    checked={filters.skills.includes(skill)}
                    onCheckedChange={() => handleSkillToggle(skill)}
                  />
                  <label htmlFor={skill} className="text-sm cursor-pointer">
                    {skill}
                  </label>
                </div>
              ))}
            </div>
            {filters.skills.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {filters.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="gap-1">
                    {skill}
                    <button
                      onClick={() => handleSkillToggle(skill)}
                      className="ml-1 hover:bg-destructive rounded-sm"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="filter-section flex gap-2 pt-4">
            <Button variant="outline" onClick={handleClear}>
              Clear All
            </Button>
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button onClick={handleApply} className="flex-1">
              Apply Filters
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}