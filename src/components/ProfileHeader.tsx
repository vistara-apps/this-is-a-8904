import React from 'react';
import { Star, MapPin, Award } from 'lucide-react';
import { User } from '../types';
import { Avatar } from './ui/Avatar';
import { Tag } from './ui/Tag';
import { Card } from './ui/Card';

interface ProfileHeaderProps {
  user: User;
  variant?: 'candidate' | 'recruiter';
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({ 
  user, 
  variant = 'candidate' 
}) => {
  return (
    <Card variant="elevated" className="animate-slide-up">
      <div className="flex items-start space-x-4">
        <Avatar src={user.profileImageUrl} alt={user.displayName} size="lg" />
        
        <div className="flex-1 space-y-3">
          <div>
            <h2 className="heading text-text-primary">{user.displayName}</h2>
            <div className="flex items-center space-x-4 text-text-secondary caption mt-1">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                {user.location}
              </div>
              <div className="flex items-center">
                <Star className="w-4 h-4 mr-1 text-yellow-500" />
                {user.reputationScore}/5.0
              </div>
              <div className="flex items-center">
                <Award className="w-4 h-4 mr-1" />
                {user.skills.length} skills
              </div>
            </div>
          </div>
          
          <p className="body text-text-secondary">{user.bio}</p>
          
          <div className="flex flex-wrap gap-2">
            {user.skills.slice(0, 5).map((skill, index) => (
              <Tag key={index} variant="skill">{skill}</Tag>
            ))}
            {user.skills.length > 5 && (
              <Tag variant="skill">+{user.skills.length - 5} more</Tag>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
};