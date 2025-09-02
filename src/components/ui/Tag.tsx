import React from 'react';

interface TagProps {
  variant?: 'skill' | 'location';
  children: React.ReactNode;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({ 
  variant = 'skill', 
  children, 
  className = '' 
}) => {
  const baseClasses = 'inline-flex items-center px-2 py-1 rounded-sm text-xs font-medium';
  const variantClasses = {
    skill: 'bg-primary/10 text-primary',
    location: 'bg-accent/10 text-accent'
  };
  
  return (
    <span className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </span>
  );
};