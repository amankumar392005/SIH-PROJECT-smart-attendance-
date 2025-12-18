import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Icon from '../../../components/AppIcon';

const AttendanceAnalytics = ({ analyticsData }) => {
  const weeklyData = [
    { day: 'Mon', attendance: 85, total: 100 },
    { day: 'Tue', attendance: 92, total: 100 },
    { day: 'Wed', attendance: 78, total: 100 },
    { day: 'Thu', attendance: 88, total: 100 },
    { day: 'Fri', attendance: 95, total: 100 },
    { day: 'Sat', attendance: 82, total: 100 }
  ];

  const monthlyTrend = [
    { month: 'Jan', percentage: 88 },
    { month: 'Feb', percentage: 85 },
    { month: 'Mar', percentage: 92 },
    { month: 'Apr', percentage: 87 },
    { month: 'May', percentage: 90 },
    { month: 'Jun', percentage: 89 }
  ];

  const statusDistribution = [
    { name: 'Present', value: 78, color: 'var(--color-success)' },
    { name: 'Absent', value: 12, color: 'var(--color-error)' },
    { name: 'Late', value: 8, color: 'var(--color-warning)' },
    { name: 'Excused', value: 2, color: 'var(--color-secondary)' }
  ];

  const lowAttendanceStudents = [
    { id: 1, name: 'Alex Johnson', rollNumber: 'CS2021001', percentage: 68, trend: 'down' },
    { id: 2, name: 'Sarah Wilson', rollNumber: 'CS2021045', percentage: 72, trend: 'up' },
    { id: 3, name: 'Mike Brown', rollNumber: 'CS2021089', percentage: 65, trend: 'down' },
    { id: 4, name: 'Emma Davis', rollNumber: 'CS2021123', percentage: 74, trend: 'stable' }
  ];

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Overall Average</p>
              <p className="text-2xl font-bold text-card-foreground">87.5%</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon name="TrendingUp" size={20} className="text-primary" />
            </div>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs">
            <Icon name="ArrowUp" size={12} className="text-success" />
            <span className="text-success">+2.3%</span>
            <span className="text-muted-foreground">from last month</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Today's Rate</p>
              <p className="text-2xl font-bold text-card-foreground">92%</p>
            </div>
            <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
              <Icon name="Users" size={20} className="text-success" />
            </div>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs">
            <span className="text-muted-foreground">184/200 students present</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Low Attendance</p>
              <p className="text-2xl font-bold text-error">12</p>
            </div>
            <div className="w-10 h-10 bg-error/10 rounded-lg flex items-center justify-center">
              <Icon name="AlertTriangle" size={20} className="text-error" />
            </div>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs">
            <span className="text-muted-foreground">Students below 75%</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Proxy Flags</p>
              <p className="text-2xl font-bold text-warning">3</p>
            </div>
            <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
              <Icon name="Flag" size={20} className="text-warning" />
            </div>
          </div>
          <div className="mt-2 flex items-center space-x-1 text-xs">
            <span className="text-muted-foreground">Requires review</span>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Attendance Chart */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">Weekly Attendance</h3>
            <Icon name="BarChart3" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Bar dataKey="attendance" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Monthly Trend */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">Monthly Trend</h3>
            <Icon name="TrendingUp" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="month" stroke="var(--color-muted-foreground)" />
                <YAxis stroke="var(--color-muted-foreground)" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'var(--color-card)', 
                    border: '1px solid var(--color-border)',
                    borderRadius: '8px'
                  }} 
                />
                <Line 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="var(--color-primary)" 
                  strokeWidth={3}
                  dot={{ fill: 'var(--color-primary)', strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">Status Distribution</h3>
            <Icon name="PieChart" size={20} className="text-muted-foreground" />
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusDistribution?.map((entry, index) => (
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
          <div className="grid grid-cols-2 gap-2 mt-4">
            {statusDistribution?.map((item, index) => (
              <div key={index} className="flex items-center space-x-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item?.color }}
                ></div>
                <span className="text-sm text-card-foreground">{item?.name}: {item?.value}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Attendance Alert */}
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-card-foreground">Low Attendance Alert</h3>
            <Icon name="AlertTriangle" size={20} className="text-error" />
          </div>
          <div className="space-y-3">
            {lowAttendanceStudents?.map((student) => (
              <div key={student?.id} className="flex items-center justify-between p-3 bg-error/5 border border-error/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-error/10 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-error">
                      {student?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-medium text-sm text-card-foreground">{student?.name}</div>
                    <div className="text-xs text-muted-foreground">{student?.rollNumber}</div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-error">{student?.percentage}%</span>
                  <Icon 
                    name={getTrendIcon(student?.trend)} 
                    size={14} 
                    className={getTrendColor(student?.trend)} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceAnalytics;