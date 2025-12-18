import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AnalyticsReportingPanel = () => {
  const [reportType, setReportType] = useState('attendance');
  const [dateRange, setDateRange] = useState('week');

  const attendanceData = [
    { name: 'Mon', present: 850, absent: 150, late: 50 },
    { name: 'Tue', present: 920, absent: 80, late: 30 },
    { name: 'Wed', present: 880, absent: 120, late: 40 },
    { name: 'Thu', present: 900, absent: 100, late: 35 },
    { name: 'Fri', present: 780, absent: 220, late: 60 },
    { name: 'Sat', present: 650, absent: 350, late: 25 },
    { name: 'Sun', present: 200, absent: 800, late: 10 }
  ];

  const departmentData = [
    { name: 'Computer Science', value: 35, color: '#2563EB' },
    { name: 'Mathematics', value: 25, color: '#7C3AED' },
    { name: 'Physics', value: 20, color: '#F59E0B' },
    { name: 'Chemistry', value: 15, color: '#10B981' },
    { name: 'Biology', value: 5, color: '#EF4444' }
  ];

  const proxyDetectionData = [
    { name: 'Week 1', detected: 12, resolved: 10, pending: 2 },
    { name: 'Week 2', detected: 8, resolved: 7, pending: 1 },
    { name: 'Week 3', detected: 15, resolved: 12, pending: 3 },
    { name: 'Week 4', detected: 6, resolved: 6, pending: 0 }
  ];

  const performanceMetrics = [
    { metric: 'Overall Attendance Rate', value: '87.5%', change: '+2.3%', trend: 'up' },
    { metric: 'Proxy Detection Rate', value: '0.8%', change: '-0.2%', trend: 'down' },
    { metric: 'System Uptime', value: '99.9%', change: '0%', trend: 'stable' },
    { metric: 'Active Users', value: '2,847', change: '+156', trend: 'up' }
  ];

  const generateReport = () => {
    console.log(`Generating ${reportType} report for ${dateRange}`);
    // Simulate report generation
    const reportData = {
      type: reportType,
      dateRange: dateRange,
      generatedAt: new Date()?.toISOString(),
      data: reportType === 'attendance' ? attendanceData : proxyDetectionData
    };
    
    // In a real app, this would trigger a download
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportType}-report-${dateRange}.json`;
    a?.click();
  };

  const renderAttendanceAnalytics = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Trends */}
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="font-medium text-card-foreground mb-4">Weekly Attendance Trends</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="present" fill="#10B981" name="Present" />
                <Bar dataKey="absent" fill="#EF4444" name="Absent" />
                <Bar dataKey="late" fill="#F59E0B" name="Late" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Distribution */}
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="font-medium text-card-foreground mb-4">Department Distribution</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {departmentData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry?.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {performanceMetrics?.map((metric, index) => (
          <div key={index} className="bg-muted/30 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h5 className="text-sm font-medium text-card-foreground">{metric?.metric}</h5>
              <Icon 
                name={metric?.trend === 'up' ? 'TrendingUp' : metric?.trend === 'down' ? 'TrendingDown' : 'Minus'} 
                size={16} 
                className={
                  metric?.trend === 'up' ? 'text-success' : 
                  metric?.trend === 'down' ? 'text-error' : 'text-muted-foreground'
                }
              />
            </div>
            <div className="text-2xl font-bold text-card-foreground mb-1">{metric?.value}</div>
            <div className={`text-sm ${
              metric?.trend === 'up' ? 'text-success' : 
              metric?.trend === 'down' ? 'text-error' : 'text-muted-foreground'
            }`}>
              {metric?.change} from last period
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderProxyAnalytics = () => (
    <div className="space-y-6">
      <div className="bg-muted/30 rounded-lg p-4">
        <h4 className="font-medium text-card-foreground mb-4">Proxy Detection Trends</h4>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={proxyDetectionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="detected" stroke="#EF4444" name="Detected" />
              <Line type="monotone" dataKey="resolved" stroke="#10B981" name="Resolved" />
              <Line type="monotone" dataKey="pending" stroke="#F59E0B" name="Pending" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-error/10 border border-error/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="AlertTriangle" size={20} className="text-error" />
            <h5 className="font-medium text-error">Total Violations</h5>
          </div>
          <div className="text-2xl font-bold text-error">41</div>
          <div className="text-sm text-error/80">This month</div>
        </div>

        <div className="bg-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="CheckCircle" size={20} className="text-success" />
            <h5 className="font-medium text-success">Resolved Cases</h5>
          </div>
          <div className="text-2xl font-bold text-success">35</div>
          <div className="text-sm text-success/80">85.4% resolution rate</div>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={20} className="text-warning" />
            <h5 className="font-medium text-warning">Pending Review</h5>
          </div>
          <div className="text-2xl font-bold text-warning">6</div>
          <div className="text-sm text-warning/80">Requires attention</div>
        </div>
      </div>
    </div>
  );

  const renderUserEngagement = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-muted/30 rounded-lg p-4">
          <h4 className="font-medium text-card-foreground mb-4">Daily Active Users</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="present" stroke="#2563EB" name="Active Users" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <h4 className="font-medium text-card-foreground">User Activity Summary</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Users" size={20} className="text-primary" />
                <span className="text-sm text-card-foreground">Total Registered Users</span>
              </div>
              <span className="font-semibold text-card-foreground">3,247</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="UserCheck" size={20} className="text-success" />
                <span className="text-sm text-card-foreground">Active This Week</span>
              </div>
              <span className="font-semibold text-card-foreground">2,891</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Smartphone" size={20} className="text-warning" />
                <span className="text-sm text-card-foreground">Mobile App Users</span>
              </div>
              <span className="font-semibold text-card-foreground">2,156</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
              <div className="flex items-center space-x-3">
                <Icon name="Monitor" size={20} className="text-secondary" />
                <span className="text-sm text-card-foreground">Web Platform Users</span>
              </div>
              <span className="font-semibold text-card-foreground">735</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const reportTypes = [
    { id: 'attendance', label: 'Attendance Analytics', icon: 'BarChart3' },
    { id: 'proxy', label: 'Proxy Detection', icon: 'Shield' },
    { id: 'engagement', label: 'User Engagement', icon: 'Users' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-card-foreground">Analytics & Reporting</h3>
          <div className="flex items-center space-x-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-md text-sm bg-background"
            >
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="quarter">This Quarter</option>
              <option value="year">This Year</option>
            </select>
            <Button variant="outline" size="sm" iconName="Download" onClick={generateReport}>
              Export Report
            </Button>
            <Button variant="default" size="sm" iconName="RefreshCw">
              Refresh Data
            </Button>
          </div>
        </div>

        {/* Report Type Tabs */}
        <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
          {reportTypes?.map((type) => (
            <button
              key={type?.id}
              onClick={() => setReportType(type?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                reportType === type?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={type?.icon} size={16} />
              <span>{type?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {reportType === 'attendance' && renderAttendanceAnalytics()}
        {reportType === 'proxy' && renderProxyAnalytics()}
        {reportType === 'engagement' && renderUserEngagement()}
      </div>
    </div>
  );
};

export default AnalyticsReportingPanel;