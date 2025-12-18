import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RegistrationPrompt = () => {
  const handleRegistrationClick = () => {
    // In a real app, this would navigate to registration
    alert('Registration functionality would be implemented here. For demo purposes, please use the mock credentials provided.');
  };

  return (
    <div className="mt-8 pt-6 border-t border-border">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-2 text-muted-foreground">
          <div className="h-px bg-border flex-1"></div>
          <span className="text-sm px-3">New to SmartAttend Pro?</span>
          <div className="h-px bg-border flex-1"></div>
        </div>
        
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Icon name="UserPlus" size={20} className="text-primary" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="font-medium text-sm text-card-foreground mb-1">
                Create Your Account
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Join your institution's attendance management system and unlock AI-powered productivity features
              </p>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRegistrationClick}
                iconName="ArrowRight"
                iconPosition="right"
                fullWidth
              >
                Register Now
              </Button>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground">
          <p>Need help? Contact your institution's IT administrator</p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationPrompt;