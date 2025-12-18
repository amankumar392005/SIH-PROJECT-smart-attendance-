import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const EmergencyAlertBanner = ({ userRole = 'student' }) => {
  const [alerts, setAlerts] = useState([]);
  const [dismissedAlerts, setDismissedAlerts] = useState(new Set());

  useEffect(() => {
    // Simulate real-time alert system
    const mockAlerts = [
      {
        id: 'emergency-001',
        type: 'emergency',
        title: 'Campus Safety Alert',
        message: 'Severe weather warning in effect. Seek shelter immediately.',
        timestamp: new Date(),
        priority: 'high',
        location: 'Campus-wide',
        requiresAcknowledgment: true
      },
      {
        id: 'maintenance-002',
        type: 'maintenance',
        title: 'System Maintenance',
        message: 'Attendance system will be offline for maintenance from 2:00 AM - 4:00 AM.',
        timestamp: new Date(Date.now() - 3600000),
        priority: 'medium',
        location: 'System-wide',
        requiresAcknowledgment: false
      }
    ];

    // Filter alerts based on current conditions
    const activeAlerts = mockAlerts?.filter(alert => {
      const isRecent = Date.now() - alert?.timestamp?.getTime() < 24 * 60 * 60 * 1000; // 24 hours
      const isNotDismissed = !dismissedAlerts?.has(alert?.id);
      return isRecent && isNotDismissed;
    });

    setAlerts(activeAlerts);
  }, [dismissedAlerts]);

  const getAlertStyles = (type, priority) => {
    const baseStyles = "border-l-4 pl-4";
    
    switch (type) {
      case 'emergency':
        return `${baseStyles} bg-error/10 border-l-error text-error-foreground`;
      case 'warning':
        return `${baseStyles} bg-warning/10 border-l-warning text-warning-foreground`;
      case 'maintenance':
        return `${baseStyles} bg-primary/10 border-l-primary text-primary-foreground`;
      default:
        return `${baseStyles} bg-muted border-l-border text-muted-foreground`;
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'emergency':
        return 'AlertTriangle';
      case 'warning':
        return 'AlertCircle';
      case 'maintenance':
        return 'Settings';
      default:
        return 'Info';
    }
  };

  const handleDismiss = (alertId) => {
    setDismissedAlerts(prev => new Set([...prev, alertId]));
  };

  const handleAcknowledge = (alertId) => {
    // Send acknowledgment to server
    console.log(`Alert ${alertId} acknowledged by user`);
    handleDismiss(alertId);
  };

  const formatTimestamp = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return timestamp?.toLocaleDateString();
  };

  if (alerts?.length === 0) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] bg-background border-b border-border">
      {alerts?.map((alert) => (
        <div
          key={alert?.id}
          className={`${getAlertStyles(alert?.type, alert?.priority)} px-4 py-3 animate-slide-in`}
        >
          <div className="flex items-start justify-between space-x-4">
            <div className="flex items-start space-x-3 flex-1 min-w-0">
              <div className="flex-shrink-0 mt-0.5">
                <Icon 
                  name={getAlertIcon(alert?.type)} 
                  size={20} 
                  className={alert?.type === 'emergency' ? 'text-error' : 'text-current'} 
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-medium text-sm truncate">{alert?.title}</h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0">
                    {formatTimestamp(alert?.timestamp)}
                  </span>
                </div>
                
                <p className="text-sm text-current/90 mb-2">{alert?.message}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {alert?.location}
                  </span>
                  
                  <div className="flex items-center space-x-2">
                    {alert?.requiresAcknowledgment ? (
                      <Button
                        variant="outline"
                        size="xs"
                        onClick={() => handleAcknowledge(alert?.id)}
                        className="text-xs"
                      >
                        Acknowledge
                      </Button>
                    ) : (
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => handleDismiss(alert?.id)}
                        iconName="X"
                        iconSize={14}
                        className="text-xs"
                      >
                        Dismiss
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default EmergencyAlertBanner;