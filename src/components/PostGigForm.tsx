import React, { useState } from 'react';
import { Card } from './ui/Card';
import { Input } from './ui/Input';
import { Button } from './ui/Button';
import { Tag } from './ui/Tag';
import { X } from 'lucide-react';

interface PostGigFormProps {
  onSubmit: (gigData: any) => void;
  onCancel?: () => void;
}

export const PostGigForm: React.FC<PostGigFormProps> = ({ 
  onSubmit, 
  onCancel 
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skills: [] as string[],
    location: '',
    compensation: '',
    durationType: '',
  });
  
  const [newSkill, setNewSkill] = useState('');
  
  const handleAddSkill = () => {
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };
  
  const handleRemoveSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.title && formData.description && formData.skills.length > 0) {
      onSubmit(formData);
    }
  };
  
  const isValid = formData.title && formData.description && formData.skills.length > 0 && 
                 formData.location && formData.compensation && formData.durationType;
  
  return (
    <Card variant="elevated" className="animate-slide-up">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <h2 className="heading mb-4">Post a New Gig</h2>
        </div>
        
        <Input
          label="Gig Title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: (e.target as HTMLInputElement).value }))}
          placeholder="e.g., Website Redesign for Local Cafe"
          required
        />
        
        <Input
          label="Description"
          variant="textarea"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: (e.target as HTMLTextAreaElement).value }))}
          placeholder="Describe the work needed, requirements, and any specific details..."
          rows={4}
          required
        />
        
        <div>
          <label className="block text-sm font-medium text-text-primary mb-2">
            Required Skills
          </label>
          <div className="flex space-x-2 mb-2">
            <Input
              value={newSkill}
              onChange={(e) => setNewSkill((e.target as HTMLInputElement).value)}
              placeholder="Add a skill..."
              className="flex-1"
              onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
            />
            <Button type="button" onClick={handleAddSkill} disabled={!newSkill.trim()}>
              Add
            </Button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.skills.map((skill, index) => (
              <div key={index} className="flex items-center">
                <Tag variant="skill">
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    className="ml-1 text-primary hover:text-primary/80"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </Tag>
              </div>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Location"
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: (e.target as HTMLInputElement).value }))}
            placeholder="e.g., Downtown, Midtown"
            required
          />
          
          <Input
            label="Duration"
            value={formData.durationType}
            onChange={(e) => setFormData(prev => ({ ...prev, durationType: (e.target as HTMLInputElement).value }))}
            placeholder="e.g., 1-2 weeks, 3 hours"
            required
          />
        </div>
        
        <Input
          label="Compensation"
          value={formData.compensation}
          onChange={(e) => setFormData(prev => ({ ...prev, compensation: (e.target as HTMLInputElement).value }))}
          placeholder="e.g., $500-800, $25/hour, Volunteer"
          required
        />
        
        <div className="flex space-x-3 pt-4">
          <Button type="submit" className="flex-1" disabled={!isValid}>
            Post Gig
          </Button>
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Card>
  );
};