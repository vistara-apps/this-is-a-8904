import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  variant?: 'default' | 'textarea';
  label?: string;
}

export const Input: React.FC<InputProps> = ({ 
  variant = 'default', 
  label,
  className = '', 
  ...props 
}) => {
  const baseClasses = 'w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent';
  
  const inputElement = variant === 'textarea' ? (
    <textarea
      className={`${baseClasses} ${className}`}
      {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
    />
  ) : (
    <input
      className={`${baseClasses} ${className}`}
      {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
    />
  );
  
  if (label) {
    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
        {inputElement}
      </div>
    );
  }
  
  return inputElement;
};