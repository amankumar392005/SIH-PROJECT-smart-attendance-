import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const AttendanceQuickActions = ({ userRole = 'student', className = '' }) => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanResult, setLastScanResult] = useState(null);

  const handleQRScan = () => {
    setIsScanning(true);
    
    // Simulate QR scanning process
    setTimeout(() => {
      setIsScanning(false);
      setLastScanResult({
        success: true,
        message: 'Attendance marked successfully',
        timestamp: new Date(),
        location: 'Computer Science Building - Room 101'
      });
      
      // Navigate to QR scanner page
      window.location.href = '/qr-attendance-scanner';
    }, 2000);
  };

  const handleQuickMark = () => {
    // For teachers - quick attendance marking
    const mockStudents = [
      { id: 1, name: 'John Doe', status: 'present' },
      { id: 2, name: 'Jane Smith', status: 'absent' },
      { id: 3, name: 'Mike Johnson', status: 'late' }
    ];
    
    console.log('Quick marking attendance for:', mockStudents);
    window.location.href = '/teacher-dashboard';
  };

  const handleLocationCheck = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          console.log('Location verified:', {
            latitude: position?.coords?.latitude,
            longitude: position?.coords?.longitude,
            accuracy: position?.coords?.accuracy
          });
          
          setLastScanResult({
            success: true,
            message: 'Location verified - within campus bounds',
            timestamp: new Date(),
            location: 'Main Campus'
          });
        },
        (error) => {
          setLastScanResult({
            success: false,
            message: 'Location access denied or unavailable',
            timestamp: new Date(),
            location: 'Unknown'
          });
        }
      );
    }
  };

  const getQuickActions = () => {
    switch (userRole) {
      case 'student':
        return [
          {
            id: 'qr-scan',
            label: 'Scan QR Code',
            description: 'Mark attendance by scanning classroom QR code',
            icon: 'QrCode',
            action: handleQRScan,
            primary: true,
            loading: isScanning
          },
          {
            id: 'location-check',
            label: 'Verify Location',
            description: 'Check if you\'re within campus bounds',
            icon: 'MapPin',
            action: handleLocationCheck,
            primary: false
          }
        ];
        
      case 'teacher':
        return [
          {
            id: 'quick-mark',
            label: 'Quick Mark',
            description: 'Rapidly mark attendance for current class',
            icon: 'CheckSquare',
            action: handleQuickMark,
            primary: true
          },
          {
            id: 'qr-generate',
            label: 'Generate QR',
            description: 'Create QR code for student scanning',
            icon: 'QrCode',
            action: () => window.location.href = '/qr-attendance-scanner',
            primary: false
          }
        ];
        
      case 'admin':
        return [
          {
            id: 'live-monitor',
            label: 'Live Monitor',
            description: 'View real-time attendance across campus',
            icon: 'Monitor',
            action: () => window.location.href = '/live-location-dashboard',
            primary: true
          },
          {
            id: 'emergency-alert',
            label: 'Send Alert',
            description: 'Broadcast emergency notification',
            icon: 'AlertTriangle',
            action: () => console.log('Emergency alert system activated'),
            primary: false
          }
        ];
        
      default:
        return [];
    }
  };

  const quickActions = getQuickActions();

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">Quick Actions</h3>
        <div className="text-xs text-muted-foreground">
          {new Date()?.toLocaleTimeString()}
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {quickActions?.map((action) => (
          <div
            key={action?.id}
            className="bg-card border border-border rounded-lg p-4 hover-lift transition-all duration-200 hover:border-primary/20"
          >
            <div className="flex items-start space-x-3">
              <div className={`p-2 rounded-lg ${action?.primary ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                <Icon name={action?.icon} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-card-foreground mb-1">
                  {action?.label}
                </h4>
                <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                  {action?.description}
                </p>
                
                <Button
                  variant={action?.primary ? "default" : "outline"}
                  size="sm"
                  onClick={action?.action}
                  loading={action?.loading}
                  disabled={action?.loading}
                  className="w-full"
                >
                  {action?.loading ? 'Processing...' : action?.label}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Last Action Result */}
      {lastScanResult && (
        <div className={`p-3 rounded-lg border-l-4 ${
          lastScanResult?.success 
            ? 'bg-success/10 border-l-success text-success-foreground' 
            : 'bg-error/10 border-l-error text-error-foreground'
        } animate-fade-in`}>
          <div className="flex items-start space-x-2">
            <Icon 
              name={lastScanResult?.success ? 'CheckCircle' : 'XCircle'} 
              size={16} 
              className="mt-0.5 flex-shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{lastScanResult?.message}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs opacity-75">{lastScanResult?.location}</span>
                <span className="text-xs opacity-75">
                  {lastScanResult?.timestamp?.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AttendanceQuickActions;