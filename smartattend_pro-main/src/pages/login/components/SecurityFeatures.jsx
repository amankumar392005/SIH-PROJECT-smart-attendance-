import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const SecurityFeatures = () => {
  const [securityStatus, setSecurityStatus] = useState({
    deviceFingerprint: 'checking',
    proxyDetection: 'checking',
    locationVerification: 'checking'
  });

  useEffect(() => {
    // Simulate security checks
    const checkSecurity = async () => {
      // Device fingerprinting
      setTimeout(() => {
        setSecurityStatus(prev => ({
          ...prev,
          deviceFingerprint: 'verified'
        }));
      }, 1000);

      // Anti-proxy detection
      setTimeout(() => {
        setSecurityStatus(prev => ({
          ...prev,
          proxyDetection: 'clean'
        }));
      }, 1500);

      // Location verification
      setTimeout(() => {
        setSecurityStatus(prev => ({
          ...prev,
          locationVerification: 'campus'
        }));
      }, 2000);
    };

    checkSecurity();
  }, []);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'checking':
        return 'Clock';
      case 'verified': case'clean': case'campus':
        return 'CheckCircle';
      case 'failed':
        return 'XCircle';
      default:
        return 'AlertCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'checking':
        return 'text-warning';
      case 'verified': case'clean': case'campus':
        return 'text-success';
      case 'failed':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusText = (type, status) => {
    const statusTexts = {
      deviceFingerprint: {
        checking: 'Verifying device...',
        verified: 'Device verified',
        failed: 'Device verification failed'
      },
      proxyDetection: {
        checking: 'Checking connection...',
        clean: 'Connection secure',
        failed: 'Proxy detected'
      },
      locationVerification: {
        checking: 'Verifying location...',
        campus: 'On campus',
        failed: 'Location verification failed'
      }
    };
    
    return statusTexts?.[type]?.[status] || 'Unknown status';
  };

  return (
    <div className="bg-muted/30 rounded-lg p-4 space-y-3">
      <div className="flex items-center space-x-2 mb-3">
        <Icon name="Shield" size={16} className="text-primary" />
        <span className="text-sm font-medium text-foreground">Security Verification</span>
      </div>
      <div className="space-y-2">
        {Object.entries(securityStatus)?.map(([type, status]) => (
          <div key={type} className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">
              {getStatusText(type, status)}
            </span>
            <Icon 
              name={getStatusIcon(status)} 
              size={14} 
              className={`${getStatusColor(status)} ${status === 'checking' ? 'animate-spin' : ''}`}
            />
          </div>
        ))}
      </div>
      <div className="text-xs text-muted-foreground mt-3 pt-3 border-t border-border">
        <div className="flex items-center space-x-1">
          <Icon name="Info" size={12} />
          <span>Enhanced security for attendance integrity</span>
        </div>
      </div>
    </div>
  );
};

export default SecurityFeatures;