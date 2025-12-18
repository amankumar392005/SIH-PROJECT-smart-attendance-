import React from 'react';
import Icon from '../../../components/AppIcon';

const InstitutionBranding = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center shadow-lg">
          <Icon name="GraduationCap" size={32} color="white" />
        </div>
      </div>
      
      <h1 className="text-2xl font-bold text-foreground mb-2">
        SmartAttend Pro
      </h1>
      
      <p className="text-muted-foreground text-sm max-w-sm mx-auto">
        Advanced attendance management system with AI-powered productivity enhancement for educational institutions
      </p>
      
      <div className="flex items-center justify-center space-x-4 mt-6 text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="Shield" size={14} />
          <span>Secure</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1">
          <Icon name="Zap" size={14} />
          <span>Real-time</span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-1">
          <Icon name="Users" size={14} />
          <span>Multi-role</span>
        </div>
      </div>
    </div>
  );
};

export default InstitutionBranding;