import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const QuickActions = ({ onAction }) => {
  const [isGeneratingQR, setIsGeneratingQR] = useState(false);
  const [isSendingAlert, setIsSendingAlert] = useState(false);

  const handleGenerateQR = async () => {
    setIsGeneratingQR(true);
    // Simulate QR generation
    setTimeout(() => {
      setIsGeneratingQR(false);
      onAction('qr-generated', { 
        qrCode: 'QR_CODE_DATA_12345',
        classId: 'CS101',
        timestamp: new Date()?.toISOString()
      });
    }, 2000);
  };

  const handleSendAlert = async () => {
    setIsSendingAlert(true);
    // Simulate alert sending
    setTimeout(() => {
      setIsSendingAlert(false);
      onAction('alert-sent', {
        message: 'Class starting in 5 minutes',
        recipients: 45,
        timestamp: new Date()?.toISOString()
      });
    }, 1500);
  };

  const quickActions = [
    {
      id: 'manual-entry',
      title: 'Manual Entry',
      description: 'Manually mark attendance for students',
      icon: 'Edit3',
      color: 'bg-primary',
      action: () => onAction('manual-entry')
    },
    {
      id: 'generate-qr',
      title: 'Generate QR Code',
      description: 'Create QR code for student scanning',
      icon: 'QrCode',
      color: 'bg-secondary',
      action: handleGenerateQR,
      loading: isGeneratingQR
    },
    {
      id: 'bulk-import',
      title: 'Bulk Import',
      description: 'Import attendance from CSV file',
      icon: 'Upload',
      color: 'bg-accent',
      action: () => onAction('bulk-import')
    },
    {
      id: 'send-alert',
      title: 'Send Alert',
      description: 'Notify students about class updates',
      icon: 'Bell',
      color: 'bg-warning',
      action: handleSendAlert,
      loading: isSendingAlert
    },
    {
      id: 'proxy-review',
      title: 'Review Flags',
      description: 'Check proxy attendance flags',
      icon: 'Flag',
      color: 'bg-error',
      action: () => onAction('proxy-review'),
      badge: 3
    },
    {
      id: 'generate-report',
      title: 'Generate Report',
      description: 'Create attendance summary report',
      icon: 'FileText',
      color: 'bg-success',
      action: () => onAction('generate-report')
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">Quick Actions</h3>
        <Icon name="Zap" size={20} className="text-muted-foreground" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickActions?.map((action) => (
          <div
            key={action?.id}
            className="relative group bg-background border border-border rounded-lg p-4 hover-lift transition-all duration-200 hover:border-primary/20 cursor-pointer"
            onClick={action?.action}
          >
            {action?.badge && (
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center text-xs font-medium">
                {action?.badge}
              </div>
            )}
            
            <div className="flex items-start space-x-3">
              <div className={`w-10 h-10 ${action?.color} rounded-lg flex items-center justify-center text-white flex-shrink-0`}>
                <Icon name={action?.icon} size={20} />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-card-foreground mb-1 group-hover:text-primary transition-colors">
                  {action?.title}
                </h4>
                <p className="text-xs text-muted-foreground line-clamp-2">
                  {action?.description}
                </p>
                
                {action?.loading && (
                  <div className="mt-2 flex items-center space-x-2">
                    <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin"></div>
                    <span className="text-xs text-primary">Processing...</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Recent Actions */}
      <div className="mt-6 pt-6 border-t border-border">
        <h4 className="text-sm font-medium text-card-foreground mb-3">Recent Actions</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Icon name="QrCode" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">QR Code generated for CS101</span>
            </div>
            <span className="text-muted-foreground">2 min ago</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Icon name="Bell" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">Alert sent to 45 students</span>
            </div>
            <span className="text-muted-foreground">5 min ago</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <Icon name="FileText" size={12} className="text-muted-foreground" />
              <span className="text-muted-foreground">Report generated for Week 12</span>
            </div>
            <span className="text-muted-foreground">1 hour ago</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickActions;