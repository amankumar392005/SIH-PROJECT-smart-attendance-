import React from 'react';
import Icon from '../../../components/AppIcon';


const QuickActionsGrid = () => {
  const quickActions = [
    {
      id: 'attendance-records',
      title: 'Attendance Records',
      description: 'View detailed attendance history',
      icon: 'Calendar',
      color: 'bg-primary',
      textColor: 'text-primary-foreground',
      action: () => window.location.href = '/attendance-records'
    },
    {
      id: 'qr-scanner',
      title: 'QR Scanner',
      description: 'Quick attendance marking',
      icon: 'QrCode',
      color: 'bg-secondary',
      textColor: 'text-secondary-foreground',
      action: () => window.location.href = '/qr-attendance-scanner'
    },
    {
      id: 'task-manager',
      title: 'Task Manager',
      description: 'Manage your daily tasks',
      icon: 'CheckSquare',
      color: 'bg-accent',
      textColor: 'text-accent-foreground',
      action: () => window.location.href = '/task-manager'
    },
    {
      id: 'profile-settings',
      title: 'Profile Settings',
      description: 'Update your preferences',
      icon: 'Settings',
      color: 'bg-muted',
      textColor: 'text-muted-foreground',
      action: () => window.location.href = '/profile-settings'
    },
    {
      id: 'emergency-contacts',
      title: 'Emergency',
      description: 'Quick access to help',
      icon: 'Phone',
      color: 'bg-error',
      textColor: 'text-error-foreground',
      action: () => window.location.href = '/emergency-contacts'
    },
    {
      id: 'campus-map',
      title: 'Campus Map',
      description: 'Navigate around campus',
      icon: 'Map',
      color: 'bg-success',
      textColor: 'text-success-foreground',
      action: () => window.location.href = '/campus-map'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <button
            key={action?.id}
            onClick={action?.action}
            className="group p-4 rounded-lg border border-border hover:border-primary/20 transition-all duration-200 hover-lift text-left"
          >
            <div className="flex flex-col items-center space-y-3">
              <div className={`p-3 rounded-lg ${action?.color} group-hover:scale-110 transition-transform duration-200`}>
                <Icon name={action?.icon} size={20} className={action?.textColor} />
              </div>
              
              <div className="text-center">
                <h4 className="font-medium text-sm text-card-foreground group-hover:text-primary transition-colors">
                  {action?.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {action?.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Recent Activity */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="text-sm font-medium text-card-foreground mb-3">Recent Activity</h4>
        <div className="space-y-2">
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-success rounded-full"></div>
            <span className="text-muted-foreground">Marked attendance for Computer Science</span>
            <span className="text-xs text-muted-foreground ml-auto">2 hours ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
            <span className="text-muted-foreground">Completed Physics assignment task</span>
            <span className="text-xs text-muted-foreground ml-auto">4 hours ago</span>
          </div>
          <div className="flex items-center space-x-3 text-sm">
            <div className="w-2 h-2 bg-warning rounded-full"></div>
            <span className="text-muted-foreground">Updated profile information</span>
            <span className="text-xs text-muted-foreground ml-auto">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsGrid;