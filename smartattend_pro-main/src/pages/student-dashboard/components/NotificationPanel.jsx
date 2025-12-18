import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NotificationPanel = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Mock real-time notifications
    const mockNotifications = [
      {
        id: 1,
        type: 'attendance_warning',
        title: 'Attendance Alert',
        message: 'Your Mathematics attendance is below 75%. Attend next 3 classes to improve.',
        timestamp: new Date(Date.now() - 300000), // 5 minutes ago
        read: false,
        priority: 'high'
      },
      {
        id: 2,
        type: 'task_reminder',
        title: 'Task Reminder',
        message: 'Complete your Physics assignment due tomorrow.',
        timestamp: new Date(Date.now() - 1800000), // 30 minutes ago
        read: false,
        priority: 'medium'
      },
      {
        id: 3,
        type: 'emergency',
        title: 'Campus Alert',
        message: 'Weather advisory: Heavy rain expected. Carry umbrellas.',
        timestamp: new Date(Date.now() - 3600000), // 1 hour ago
        read: true,
        priority: 'high'
      },
      {
        id: 4,
        type: 'achievement',
        title: 'Achievement Unlocked!',
        message: 'You\'ve maintained 90%+ attendance for 2 weeks straight!',
        timestamp: new Date(Date.now() - 7200000), // 2 hours ago
        read: true,
        priority: 'low'
      }
    ];

    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications?.filter(n => !n?.read)?.length);
  }, []);

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'attendance_warning': return 'AlertTriangle';
      case 'task_reminder': return 'Clock';
      case 'emergency': return 'AlertCircle';
      case 'achievement': return 'Award';
      default: return 'Bell';
    }
  };

  const getNotificationColor = (type, priority) => {
    if (type === 'emergency' || priority === 'high') return 'text-error';
    if (priority === 'medium') return 'text-warning';
    if (type === 'achievement') return 'text-success';
    return 'text-primary';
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

  const markAsRead = (notificationId) => {
    setNotifications(prev => 
      prev?.map(n => 
        n?.id === notificationId ? { ...n, read: true } : n
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev?.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Icon name="Bell" size={20} className="text-card-foreground" />
            {unreadCount > 0 && (
              <div className="absolute -top-2 -right-2 w-5 h-5 bg-error text-white text-xs rounded-full flex items-center justify-center">
                {unreadCount}
              </div>
            )}
          </div>
          <h3 className="text-lg font-semibold text-card-foreground">Notifications</h3>
        </div>
        
        {unreadCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={markAllAsRead}
            className="text-xs"
          >
            Mark all read
          </Button>
        )}
      </div>
      <div className="space-y-3 max-h-80 overflow-y-auto">
        {notifications?.length === 0 ? (
          <div className="text-center py-8">
            <Icon name="Bell" size={32} className="text-muted-foreground mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">No notifications yet</p>
          </div>
        ) : (
          notifications?.map((notification) => (
            <div
              key={notification?.id}
              className={`p-3 rounded-lg border transition-colors cursor-pointer ${
                notification?.read 
                  ? 'border-border bg-background/50' :'border-primary/20 bg-primary/5'
              }`}
              onClick={() => !notification?.read && markAsRead(notification?.id)}
            >
              <div className="flex items-start space-x-3">
                <div className={`p-1.5 rounded-lg ${
                  notification?.read ? 'bg-muted' : 'bg-primary/10'
                }`}>
                  <Icon 
                    name={getNotificationIcon(notification?.type)} 
                    size={16} 
                    className={getNotificationColor(notification?.type, notification?.priority)}
                  />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className={`text-sm font-medium ${
                      notification?.read ? 'text-muted-foreground' : 'text-card-foreground'
                    }`}>
                      {notification?.title}
                    </h4>
                    <span className="text-xs text-muted-foreground">
                      {formatTimestamp(notification?.timestamp)}
                    </span>
                  </div>
                  
                  <p className={`text-sm ${
                    notification?.read ? 'text-muted-foreground' : 'text-card-foreground/80'
                  } line-clamp-2`}>
                    {notification?.message}
                  </p>
                  
                  {!notification?.read && (
                    <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      {/* View All Button */}
      <div className="mt-4 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => window.location.href = '/notifications'}
          className="w-full text-sm"
        >
          View All Notifications
        </Button>
      </div>
    </div>
  );
};

export default NotificationPanel;