import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EmergencyAlertBanner from '../../components/ui/EmergencyAlertBanner';
import SystemMetricsCard from './components/SystemMetricsCard';
import ProxyDetectionTable from './components/ProxyDetectionTable';
import LiveLocationMap from './components/LiveLocationMap';
import UserManagementPanel from './components/UserManagementPanel';
import SystemConfigurationPanel from './components/SystemConfigurationPanel';
import AnalyticsReportingPanel from './components/AnalyticsReportingPanel';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const AdminControlPanel = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [systemStatus, setSystemStatus] = useState('operational');
  const [lastRefresh, setLastRefresh] = useState(new Date());

  useEffect(() => {
    // Simulate real-time data updates
    const interval = setInterval(() => {
      setLastRefresh(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const systemMetrics = [
    {
      title: 'Total Students',
      value: '2,847',
      change: '+156',
      changeType: 'positive',
      icon: 'Users',
      color: 'primary'
    },
    {
      title: 'Attendance Rate',
      value: '87.5%',
      change: '+2.3%',
      changeType: 'positive',
      icon: 'TrendingUp',
      color: 'success'
    },
    {
      title: 'Proxy Alerts',
      value: '6',
      change: '-3',
      changeType: 'positive',
      icon: 'AlertTriangle',
      color: 'warning'
    },
    {
      title: 'System Uptime',
      value: '99.9%',
      change: '0%',
      changeType: 'stable',
      icon: 'Activity',
      color: 'success'
    }
  ];

  const quickActions = [
    {
      id: 'emergency-broadcast',
      label: 'Emergency Broadcast',
      description: 'Send campus-wide emergency alert',
      icon: 'AlertTriangle',
      variant: 'destructive',
      action: () => console.log('Emergency broadcast initiated')
    },
    {
      id: 'system-maintenance',
      label: 'System Maintenance',
      description: 'Schedule or initiate maintenance mode',
      icon: 'Settings',
      variant: 'outline',
      action: () => console.log('Maintenance mode activated')
    },
    {
      id: 'bulk-notifications',
      label: 'Bulk Notifications',
      description: 'Send notifications to user groups',
      icon: 'MessageSquare',
      variant: 'outline',
      action: () => console.log('Bulk notification system opened')
    },
    {
      id: 'backup-system',
      label: 'Backup System',
      description: 'Create system backup or restore',
      icon: 'Database',
      variant: 'outline',
      action: () => console.log('Backup system accessed')
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'users', label: 'User Management', icon: 'Users' },
    { id: 'location', label: 'Live Location', icon: 'MapPin' },
    { id: 'proxy', label: 'Proxy Detection', icon: 'Shield' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'configuration', label: 'Configuration', icon: 'Settings' }
  ];

  const handleRefreshData = () => {
    setLastRefresh(new Date());
    console.log('Refreshing all dashboard data...');
  };

  const renderOverview = () => (
    <div className="space-y-6">
      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {systemMetrics?.map((metric, index) => (
          <SystemMetricsCard
            key={index}
            title={metric?.title}
            value={metric?.value}
            change={metric?.change}
            changeType={metric?.changeType}
            icon={metric?.icon}
            color={metric?.color}
          />
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions?.map((action) => (
            <div key={action?.id} className="p-4 border border-border rounded-lg hover-lift">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg ${
                  action?.variant === 'destructive' ? 'bg-error/10 text-error' : 'bg-primary/10 text-primary'
                }`}>
                  <Icon name={action?.icon} size={20} />
                </div>
                <h4 className="font-medium text-card-foreground">{action?.label}</h4>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{action?.description}</p>
              <Button
                variant={action?.variant}
                size="sm"
                onClick={action?.action}
                className="w-full"
              >
                {action?.label}
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Proxy Alerts */}
      <ProxyDetectionTable />
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <EmergencyAlertBanner userRole="admin" />
      <Header userRole="admin" onToggleSidebar={() => {}} />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Admin Control Panel</h1>
                <p className="text-muted-foreground mt-2">
                  Comprehensive system oversight and configuration management
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <div className="text-sm text-muted-foreground">
                  Last updated: {lastRefresh?.toLocaleTimeString()}
                </div>
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${
                  systemStatus === 'operational' ? 'bg-success/10 text-success' :
                  systemStatus === 'maintenance'? 'bg-warning/10 text-warning' : 'bg-error/10 text-error'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${
                    systemStatus === 'operational' ? 'bg-success' :
                    systemStatus === 'maintenance'? 'bg-warning' : 'bg-error'
                  }`}></div>
                  <span className="capitalize">{systemStatus}</span>
                </div>
                <Button variant="outline" size="sm" iconName="RefreshCw" onClick={handleRefreshData}>
                  Refresh
                </Button>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="mb-8">
            <div className="flex space-x-1 bg-muted p-1 rounded-lg overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                    activeTab === tab?.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && renderOverview()}
            {activeTab === 'users' && <UserManagementPanel />}
            {activeTab === 'location' && <LiveLocationMap />}
            {activeTab === 'proxy' && <ProxyDetectionTable />}
            {activeTab === 'analytics' && <AnalyticsReportingPanel />}
            {activeTab === 'configuration' && <SystemConfigurationPanel />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminControlPanel;