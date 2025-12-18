import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MockCredentialsHelper = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const mockCredentials = [
    {
      role: 'Student',
      email: 'john.student@university.edu',
      password: 'student123',
      description: 'Access student dashboard with attendance tracking'
    },
    {
      role: 'Teacher',
      email: 'sarah.teacher@university.edu',
      password: 'teacher123',
      description: 'Manage class attendance and generate reports'
    },
    {
      role: 'Administrator',
      email: 'admin@university.edu',
      password: 'admin123',
      description: 'Full system access with analytics and monitoring'
    },
    {
      role: 'Counselor',
      email: 'counselor@university.edu',
      password: 'counselor123',
      description: 'Student guidance with productivity insights'
    }
  ];

  const handleCredentialClick = (credential) => {
    // Dispatch custom event to fill form
    window.dispatchEvent(new CustomEvent('fillLoginForm', {
      detail: {
        email: credential.email,
        password: credential.password,
        role: credential.role.toLowerCase()
      }
    }));
  };

  return (
    <div className="mt-6">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsExpanded(!isExpanded)}
        iconName={isExpanded ? 'ChevronUp' : 'ChevronDown'}
        iconPosition="right"
        className="w-full text-xs text-muted-foreground hover:text-foreground"
      >
        Demo Credentials
      </Button>
      {isExpanded && (
        <div className="mt-3 space-y-2 animate-fade-in">
          {mockCredentials?.map((credential, index) => (
            <div
              key={index}
              onClick={() => handleCredentialClick(credential)}
              className="bg-muted/50 rounded-lg p-3 cursor-pointer hover:bg-muted transition-colors border border-transparent hover:border-border"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground">
                  {credential?.role}
                </span>
                <Icon name="Copy" size={14} className="text-muted-foreground" />
              </div>
              <div className="text-xs text-muted-foreground space-y-1">
                <div className="font-mono">{credential?.email}</div>
                <div className="font-mono">Password: {credential?.password}</div>
                <div className="text-xs opacity-75">{credential?.description}</div>
              </div>
            </div>
          ))}
          
          <div className="text-xs text-muted-foreground text-center pt-2 border-t border-border">
            <div className="flex items-center justify-center space-x-1">
              <Icon name="Info" size={12} />
              <span>Click any credential to auto-fill the form</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MockCredentialsHelper;