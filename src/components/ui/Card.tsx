import React from 'react';

interface CardProps {
  variant?: 'default' | 'elevated';
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ 
  variant = 'default', 
  children, 
  className = '' 
}) => {
  const baseClasses = 'bg-surface rounded-lg p-lg';
  const variantClasses = {
    default: 'border border-gray-200',
    elevated: 'shadow-card'
  };
  
  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  );
};