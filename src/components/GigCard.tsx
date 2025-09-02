import React from 'react';
import { Clock, MapPin, Users, DollarSign } from 'lucide-react';
import { Gig } from '../types';
import { Card } from './ui/Card';
import { Tag } from './ui/Tag';
import { Button } from './ui/Button';

interface GigCardProps {
  gig: Gig;
  variant?: 'listed' | 'applied';
  onApply?: (gigId: string) => void;
  onViewDetails?: (gigId: string) => void;
}

export const GigCard: React.FC<GigCardProps> = ({ 
  gig, 
  variant = 'listed', 
  onApply,
  onViewDetails 
}) => {
  return (
    <Card variant="elevated" className="hover:shadow-lg transition-shadow animate-fade-in">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <h3 className="heading text-lg text-text-primary">{gig.title}</h3>
          <div className="flex items-center text-accent caption">
            <DollarSign className="w-4 h-4 mr-1" />
            {gig.compensation}
          </div>
        </div>
        
        <p className="body text-text-secondary line-clamp-2">{gig.description}</p>
        
        <div className="flex flex-wrap gap-2">
          {gig.skillRequired.slice(0, 3).map((skill, index) => (
            <Tag key={index} variant="skill">{skill}</Tag>
          ))}
          {gig.skillRequired.length > 3 && (
            <Tag variant="skill">+{gig.skillRequired.length - 3} more</Tag>
          )}
        </div>
        
        <div className="flex items-center justify-between text-text-secondary caption">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              {gig.location}
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {gig.durationType}
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              {gig.applicantCount || 0} applied
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2 pt-2">
          <Button 
            variant="primary" 
            size="sm" 
            className="flex-1"
            onClick={() => onApply?.(gig.gigId)}
            disabled={variant === 'applied'}
          >
            {variant === 'applied' ? 'Applied' : 'Apply Now'}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => onViewDetails?.(gig.gigId)}
          >
            Details
          </Button>
        </div>
      </div>
    </Card>
  );
};