import { useState, useEffect, useRef } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, Upload, FileText } from 'lucide-react';

interface Opportunity {
  id: number;
  title: string;
  company: string;
}

interface ApplicationModalProps {
  opportunity: Opportunity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ApplicationModal({ opportunity, open, onOpenChange }: ApplicationModalProps) {
  const [formData, setFormData] = useState({
    coverLetter: '',
    experience: '',
    whyInterested: '',
    availability: '',
    portfolio: '',
    resume: null as File | null
  });
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (open && formRef.current) {
      formRef.current.classList.add('animate-fade-in');
    }
  }, [open]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, resume: file }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));

    toast({
      title: "Application submitted!",
      description: `Your application for ${opportunity?.title} has been sent to ${opportunity?.company}.`
    });

    setFormData({
      coverLetter: '',
      experience: '',
      whyInterested: '',
      availability: '',
      portfolio: '',
      resume: null
    });
    setLoading(false);
    onOpenChange(false);
  };

  if (!opportunity) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Send className="h-5 w-5" />
            Apply for {opportunity.title}
          </DialogTitle>
        </DialogHeader>
        
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="form-field p-4 bg-muted/50 rounded-lg">
            <h3 className="font-medium">Applying to:</h3>
            <p className="text-muted-foreground">{opportunity.title} at {opportunity.company}</p>
          </div>

          <div className="form-field space-y-2">
            <Label htmlFor="coverLetter">Cover Letter*</Label>
            <Textarea
              id="coverLetter"
              placeholder={`Dear ${opportunity.company} team,\n\nI am excited to apply for the ${opportunity.title} position...`}
              rows={6}
              value={formData.coverLetter}
              onChange={(e) => setFormData(prev => ({ ...prev, coverLetter: e.target.value }))}
              required
            />
          </div>

          <div className="form-field space-y-2">
            <Label htmlFor="experience">Relevant Experience*</Label>
            <Textarea
              id="experience"
              placeholder="Describe your relevant experience, projects, and skills..."
              rows={4}
              value={formData.experience}
              onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value }))}
              required
            />
          </div>

          <div className="form-field space-y-2">
            <Label htmlFor="whyInterested">Why are you interested in this role?*</Label>
            <Textarea
              id="whyInterested"
              placeholder="What excites you about this opportunity and company?"
              rows={3}
              value={formData.whyInterested}
              onChange={(e) => setFormData(prev => ({ ...prev, whyInterested: e.target.value }))}
              required
            />
          </div>

          <div className="form-field grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="availability">Availability*</Label>
              <Input
                id="availability"
                placeholder="Immediately / 2 weeks notice"
                value={formData.availability}
                onChange={(e) => setFormData(prev => ({ ...prev, availability: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="portfolio">Portfolio URL (optional)</Label>
              <Input
                id="portfolio"
                placeholder="https://yourportfolio.com"
                value={formData.portfolio}
                onChange={(e) => setFormData(prev => ({ ...prev, portfolio: e.target.value }))}
              />
            </div>
          </div>

          <div className="form-field space-y-2">
            <Label htmlFor="resume">Resume/CV*</Label>
            <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
              <input
                type="file"
                id="resume"
                accept=".pdf,.doc,.docx"
                onChange={handleFileChange}
                className="hidden"
                required
              />
              <label htmlFor="resume" className="cursor-pointer">
                {formData.resume ? (
                  <div className="flex items-center justify-center gap-2 text-primary">
                    <FileText className="h-5 w-5" />
                    {formData.resume.name}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <Upload className="h-8 w-8 mx-auto text-muted-foreground" />
                    <div className="text-sm text-muted-foreground">
                      Click to upload your resume (PDF, DOC, DOCX)
                    </div>
                  </div>
                )}
              </label>
            </div>
          </div>

          <div className="form-field flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="flex-1 gap-2">
              <Send className="h-4 w-4" />
              {loading ? 'Submitting...' : 'Submit Application'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}