import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Plus, Briefcase } from 'lucide-react';

interface PostJobModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onJobPosted: () => void;
}

export function PostJobModal({ open, onOpenChange, onJobPosted }: PostJobModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    type: '',
    location: '',
    duration: '',
    description: '',
    requirements: '',
    skills: '',
    salary: ''
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && formRef.current) {
      formRef.current.classList.add('animate-fade-in');
    }
  }, [open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast({
      title: "Job posted successfully!",
      description: `${formData.title} has been posted and is now live.`
    });

    setFormData({
      title: '',
      type: '',
      location: '',
      duration: '',
      description: '',
      requirements: '',
      skills: '',
      salary: ''
    });
    setLoading(false);
    onOpenChange(false);
    onJobPosted();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Post New Job Position
          </DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit}>
          <div ref={formRef} className="space-y-4">
            <div className="form-field grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="title">Job Title*</Label>
                <Input
                  id="title"
                  placeholder="Frontend Developer Intern"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Job Type*</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value }))}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select job type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="internship">Internship</SelectItem>
                    <SelectItem value="part-time">Part-time</SelectItem>
                    <SelectItem value="full-time">Full-time</SelectItem>
                    <SelectItem value="contract">Contract</SelectItem>
                    <SelectItem value="freelance">Freelance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="form-field grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location*</Label>
                <Input
                  id="location"
                  placeholder="Remote / San Francisco, CA"
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="duration">Duration</Label>
                <Input
                  id="duration"
                  placeholder="3 months"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-field space-y-2">
              <Label htmlFor="description">Job Description*</Label>
              <Textarea
                id="description"
                placeholder="Describe the role, responsibilities, and what the candidate will learn..."
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                required
              />
            </div>

            <div className="form-field space-y-2">
              <Label htmlFor="requirements">Requirements*</Label>
              <Textarea
                id="requirements"
                placeholder="List the skills, experience, and qualifications needed..."
                rows={3}
                value={formData.requirements}
                onChange={(e) => setFormData(prev => ({ ...prev, requirements: e.target.value }))}
                required
              />
            </div>

            <div className="form-field grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="skills">Required Skills (comma-separated)*</Label>
                <Input
                  id="skills"
                  placeholder="React, TypeScript, CSS"
                  value={formData.skills}
                  onChange={(e) => setFormData(prev => ({ ...prev, skills: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="salary">Salary/Compensation</Label>
                <Input
                  id="salary"
                  placeholder="$20/hour or Unpaid"
                  value={formData.salary}
                  onChange={(e) => setFormData(prev => ({ ...prev, salary: e.target.value }))}
                />
              </div>
            </div>

            <div className="form-field flex gap-2 pt-4">
              <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="flex-1 gap-2">
                <Plus className="h-4 w-4" />
                {loading ? 'Posting...' : 'Post Job'}
              </Button>
            </div>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}