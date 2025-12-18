import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';

const LocationAnalytics = ({ students, timeRange = '1h' }) => {
  const [activeTab, setActiveTab] = useState('density'); // density, occupancy, movement, alerts

  // Mock analytics data
  const densityData = [
    { area: 'Main Building', count: 45, capacity: 100, percentage: 45 },
    { area: 'Science Block', count: 32, capacity: 80, percentage: 40 },
    { area: 'Library', count: 28, capacity: 60, percentage: 47 },
    { area: 'Cafeteria', count: 67, capacity: 120, percentage: 56 },
    { area: 'Sports Complex', count: 15, capacity: 50, percentage: 30 },
    { area: 'Auditorium', count: 8, capacity: 200, percentage: 4 }
  ];

  const occupancyData = [
    { name: 'Present', value: 156, color: '#10B981' },
    { name: 'Late', value: 23, color: '#F59E0B' },
    { name: 'Absent', value: 41, color: '#6B7280' },
    { name: 'Emergency', value: 3, color: '#EF4444' }
  ];

  const movementData = [
    { time: '09:00', entries: 45, exits: 12 },
    { time: '10:00', entries: 32, exits: 18 },
    { time: '11:00', entries: 28, exits: 25 },
    { time: '12:00', entries: 67, exits: 43 },
    { time: '13:00', entries: 52, exits: 38 },
    { time: '14:00', entries: 38, exits: 29 },
    { time: '15:00', entries: 25, exits: 45 }
  ];

  const alertsData = [
    { id: 1, type: 'Unauthorized Area', student: 'John Doe', time: '14:32', severity: 'high' },
    { id: 2, type: 'Extended Absence', student: 'Jane Smith', time: '14:15', severity: 'medium' },
    { id: 3, type: 'Geofence Violation', student: 'Mike Johnson', time: '13:58', severity: 'high' },
    { id: 4, type: 'Emergency Alert', student: 'Sarah Wilson', time: '13:45', severity: 'critical' }
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-error';
      case 'high': return 'text-warning';
      case 'medium': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      default: return 'Bell';
    }
  };

  const renderDensityAnalytics = () => (
    <div className="space-y-4">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={densityData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="area" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
            />
            <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {densityData?.map((area) => (
          <div key={area?.area} className="bg-muted/50 rounded-lg p-3">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-card-foreground">{area?.area}</h4>
              <span className="text-xs text-muted-foreground">
                {area?.count}/{area?.capacity}
              </span>
            </div>
            <div className="w-full bg-background rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-300 ${
                  area?.percentage > 80 ? 'bg-error' :
                  area?.percentage > 60 ? 'bg-warning' : 'bg-success'
                }`}
                style={{ width: `${area?.percentage}%` }}
              ></div>
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              {area?.percentage}% occupied
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderOccupancyAnalytics = () => (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={occupancyData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={5}
              dataKey="value"
            >
              {occupancyData?.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry?.color} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {occupancyData?.map((item) => (
          <div key={item?.name} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: item?.color }}
              ></div>
              <span className="text-sm font-medium text-card-foreground">{item?.name}</span>
            </div>
            <div className="text-right">
              <div className="text-lg font-semibold text-card-foreground">{item?.value}</div>
              <div className="text-xs text-muted-foreground">
                {((item?.value / occupancyData?.reduce((sum, d) => sum + d?.value, 0)) * 100)?.toFixed(1)}%
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderMovementAnalytics = () => (
    <div className="space-y-4">
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={movementData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis 
              dataKey="time" 
              stroke="var(--color-muted-foreground)"
              fontSize={12}
            />
            <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'var(--color-card)',
                border: '1px solid var(--color-border)',
                borderRadius: '8px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="entries" 
              stroke="var(--color-success)" 
              strokeWidth={2}
              name="Entries"
            />
            <Line 
              type="monotone" 
              dataKey="exits" 
              stroke="var(--color-warning)" 
              strokeWidth={2}
              name="Exits"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-success/10 border border-success/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="ArrowRight" size={16} className="text-success" />
            <span className="text-sm font-medium text-success">Total Entries</span>
          </div>
          <div className="text-2xl font-bold text-success">287</div>
          <div className="text-xs text-success/80">+12% from yesterday</div>
        </div>

        <div className="bg-warning/10 border border-warning/20 rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="ArrowLeft" size={16} className="text-warning" />
            <span className="text-sm font-medium text-warning">Total Exits</span>
          </div>
          <div className="text-2xl font-bold text-warning">210</div>
          <div className="text-xs text-warning/80">-5% from yesterday</div>
        </div>
      </div>
    </div>
  );

  const renderAlertsAnalytics = () => (
    <div className="space-y-4">
      {alertsData?.map((alert) => (
        <div 
          key={alert?.id}
          className="flex items-center justify-between p-4 bg-card border border-border rounded-lg hover:border-primary/20 transition-colors duration-200"
        >
          <div className="flex items-center space-x-3">
            <Icon 
              name={getSeverityIcon(alert?.severity)} 
              size={20} 
              className={getSeverityColor(alert?.severity)}
            />
            <div>
              <h4 className="font-medium text-sm text-card-foreground">{alert?.type}</h4>
              <p className="text-xs text-muted-foreground">
                Student: {alert?.student} • {alert?.time}
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className={`text-xs px-2 py-1 rounded-full ${
              alert?.severity === 'critical' ? 'bg-error/10 text-error' :
              alert?.severity === 'high' ? 'bg-warning/10 text-warning' :
              alert?.severity === 'medium'? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
            }`}>
              {alert?.severity}
            </span>
            
            <Button
              variant="ghost"
              size="xs"
              iconName="ExternalLink"
              iconSize={12}
            />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden elevation-1">
      <div className="p-4 border-b border-border">
        <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2 mb-4">
          <Icon name="BarChart3" size={20} />
          <span>Location Analytics</span>
        </h3>

        <div className="flex space-x-1">
          {[
            { key: 'density', label: 'Density', icon: 'Users' },
            { key: 'occupancy', label: 'Occupancy', icon: 'PieChart' },
            { key: 'movement', label: 'Movement', icon: 'TrendingUp' },
            { key: 'alerts', label: 'Alerts', icon: 'AlertTriangle' }
          ]?.map((tab) => (
            <Button
              key={tab?.key}
              variant={activeTab === tab?.key ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveTab(tab?.key)}
              iconName={tab?.icon}
              iconPosition="left"
              iconSize={14}
            >
              {tab?.label}
            </Button>
          ))}
        </div>
      </div>
      <div className="p-4">
        {activeTab === 'density' && renderDensityAnalytics()}
        {activeTab === 'occupancy' && renderOccupancyAnalytics()}
        {activeTab === 'movement' && renderMovementAnalytics()}
        {activeTab === 'alerts' && renderAlertsAnalytics()}
      </div>
    </div>
  );
};

export default LocationAnalytics;