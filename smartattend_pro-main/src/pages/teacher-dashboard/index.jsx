import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EmergencyAlertBanner from '../../components/ui/EmergencyAlertBanner';
import ClassOverviewCard from './components/ClassOverviewCard';
import AttendanceGrid from './components/AttendanceGrid';
import AttendanceAnalytics from './components/AttendanceAnalytics';
import QuickActions from './components/QuickActions';
import ClassFilter from './components/ClassFilter';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const TeacherDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedClass, setSelectedClass] = useState('all');
  const [selectedDate, setSelectedDate] = useState('today');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());

  // Mock data for classes
  const mockClasses = [
    {
      id: 'cs101',
      subject: 'Data Structures & Algorithms',
      code: 'CS101',
      section: 'Section A',
      enrolledStudents: 45,
      todayPresent: 38,
      attendancePercentage: 87,
      schedule: 'Mon, Wed, Fri 9:00 AM',
      lastUpdated: '10 mins ago'
    },
    {
      id: 'cs102',
      subject: 'Database Management Systems',
      code: 'CS102',
      section: 'Section B',
      enrolledStudents: 42,
      todayPresent: 35,
      attendancePercentage: 82,
      schedule: 'Tue, Thu 11:00 AM',
      lastUpdated: '15 mins ago'
    },
    {
      id: 'cs201',
      subject: 'Software Engineering',
      code: 'CS201',
      section: 'Section A',
      enrolledStudents: 38,
      todayPresent: 36,
      attendancePercentage: 94,
      schedule: 'Mon, Wed 2:00 PM',
      lastUpdated: '5 mins ago'
    },
    {
      id: 'cs301',
      subject: 'Machine Learning',
      code: 'CS301',
      section: 'Section C',
      enrolledStudents: 32,
      todayPresent: 28,
      attendancePercentage: 89,
      schedule: 'Tue, Thu 3:30 PM',
      lastUpdated: '20 mins ago'
    }
  ];

  // Mock student data for attendance grid
  const mockStudents = [
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@university.edu',
      rollNumber: 'CS2021001',
      status: 'present',
      timestamp: '09:15 AM'
    },
    {
      id: 2,
      name: 'Sarah Johnson',
      email: 'sarah.j@university.edu',
      rollNumber: 'CS2021002',
      status: 'late',
      timestamp: '09:25 AM'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.brown@university.edu',
      rollNumber: 'CS2021003',
      status: 'absent',
      timestamp: null
    },
    {
      id: 4,
      name: 'Emily Davis',
      email: 'emily.davis@university.edu',
      rollNumber: 'CS2021004',
      status: 'present',
      timestamp: '09:10 AM'
    },
    {
      id: 5,
      name: 'David Wilson',
      email: 'david.wilson@university.edu',
      rollNumber: 'CS2021005',
      status: 'excused',
      timestamp: null
    }
  ];

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleViewClassDetails = (classId) => {
    setSelectedClass(classId);
    setActiveTab('attendance');
  };

  const handleMarkAttendance = (classId) => {
    setSelectedClass(classId);
    setActiveTab('attendance');
  };

  const handleUpdateAttendance = (studentId, status) => {
    console.log(`Updating student ${studentId} to ${status}`);
    // In real app, this would update the backend
  };

  const handleBulkUpdate = (updates) => {
    console.log('Bulk updating attendance:', updates);
    // In real app, this would send bulk updates to backend
  };

  const handleQuickAction = (actionType, data) => {
    console.log(`Quick action: ${actionType}`, data);
    
    switch (actionType) {
      case 'manual-entry': setActiveTab('attendance');
        break;
      case 'qr-generated':
        // Navigate to QR scanner page
        window.location.href = '/qr-attendance-scanner';
        break;
      case 'bulk-import':
        // Handle bulk import
        break;
      case 'alert-sent':
        // Show success message
        break;
      case 'proxy-review': setActiveTab('analytics');
        break;
      case 'generate-report':
        // Generate and download report
        break;
      default:
        break;
    }
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLastUpdated(new Date());
    }, 1000);
  };

  const tabs = [
    { id: 'overview', label: 'Class Overview', icon: 'LayoutGrid' },
    { id: 'attendance', label: 'Attendance Grid', icon: 'CheckSquare' },
    { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
    { id: 'actions', label: 'Quick Actions', icon: 'Zap' }
  ];

  return (
    <div className="min-h-screen bg-background">
      <EmergencyAlertBanner userRole="teacher" />
      <Header userRole="teacher" onToggleSidebar={() => {}} />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Page Header */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Teacher Dashboard</h1>
              <p className="text-muted-foreground">
                Manage attendance records and monitor class performance
              </p>
            </div>
            <div className="flex items-center space-x-3 mt-4 sm:mt-0">
              <div className="text-sm text-muted-foreground">
                Last updated: {lastUpdated?.toLocaleTimeString()}
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                loading={isLoading}
                iconName="RefreshCw"
                iconPosition="left"
                iconSize={14}
              >
                Refresh
              </Button>
              <Button
                variant="default"
                size="sm"
                onClick={() => window.location.href = '/qr-attendance-scanner'}
                iconName="QrCode"
                iconPosition="left"
                iconSize={14}
              >
                QR Scanner
              </Button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="border-b border-border mb-6">
            <nav className="flex space-x-8 overflow-x-auto">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-200 ${
                    activeTab === tab?.id
                      ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="space-y-6">
            {activeTab === 'overview' && (
              <>
                <ClassFilter
                  selectedClass={selectedClass}
                  onClassChange={setSelectedClass}
                  selectedDate={selectedDate}
                  onDateChange={setSelectedDate}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onRefresh={handleRefresh}
                />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                  {mockClasses?.map((classData) => (
                    <ClassOverviewCard
                      key={classData?.id}
                      classData={classData}
                      onViewDetails={handleViewClassDetails}
                      onMarkAttendance={handleMarkAttendance}
                    />
                  ))}
                </div>
              </>
            )}

            {activeTab === 'attendance' && (
              <>
                <ClassFilter
                  selectedClass={selectedClass}
                  onClassChange={setSelectedClass}
                  selectedDate={selectedDate}
                  onDateChange={setSelectedDate}
                  statusFilter={statusFilter}
                  onStatusFilterChange={setStatusFilter}
                  searchTerm={searchTerm}
                  onSearchChange={setSearchTerm}
                  onRefresh={handleRefresh}
                />
                
                <AttendanceGrid
                  students={mockStudents}
                  onUpdateAttendance={handleUpdateAttendance}
                  onBulkUpdate={handleBulkUpdate}
                  selectedDate={new Date()?.toLocaleDateString()}
                />
              </>
            )}

            {activeTab === 'analytics' && (
              <AttendanceAnalytics analyticsData={{}} />
            )}

            {activeTab === 'actions' && (
              <QuickActions onAction={handleQuickAction} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;