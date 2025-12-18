import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EmergencyAlertBanner from '../../components/ui/EmergencyAlertBanner';
import MapView from './components/MapView';
import LocationFilters from './components/LocationFilters';
import StudentLocationList from './components/StudentLocationList';
import LocationAnalytics from './components/LocationAnalytics';
import EmergencyCoordination from './components/EmergencyCoordination';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const LiveLocationDashboard = () => {
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [filters, setFilters] = useState({
    classFilter: '',
    statusFilter: '',
    buildingFilter: '',
    searchQuery: '',
    emergencyOnly: false,
    timeRange: '1h'
  });
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  // Mock student location data
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'John Doe',
      studentId: 'STU001',
      location: { lat: 40.7129, lng: -74.0059 },
      attendanceStatus: 'present',
      currentClass: 'CS101',
      lastSeen: new Date(Date.now() - 300000)?.toISOString(),
      emergencyStatus: null,
      building: 'main',
      floor: 2,
      room: '201A'
    },
    {
      id: 2,
      name: 'Jane Smith',
      studentId: 'STU002',
      location: { lat: 40.7127, lng: -74.0061 },
      attendanceStatus: 'late',
      currentClass: 'MATH201',
      lastSeen: new Date(Date.now() - 600000)?.toISOString(),
      emergencyStatus: null,
      building: 'science',
      floor: 1,
      room: '105B'
    },
    {
      id: 3,
      name: 'Mike Johnson',
      studentId: 'STU003',
      location: { lat: 40.7130, lng: -74.0058 },
      attendanceStatus: 'present',
      currentClass: 'PHYS301',
      lastSeen: new Date(Date.now() - 120000)?.toISOString(),
      emergencyStatus: null,
      building: 'library',
      floor: 3,
      room: 'Study Hall'
    },
    {
      id: 4,
      name: 'Sarah Wilson',
      studentId: 'STU004',
      location: { lat: 40.7125, lng: -74.0063 },
      attendanceStatus: 'present',
      currentClass: 'ENG102',
      lastSeen: new Date(Date.now() - 180000)?.toISOString(),
      emergencyStatus: 'Medical assistance requested',
      building: 'sports',
      floor: 1,
      room: 'Gymnasium'
    },
    {
      id: 5,
      name: 'David Brown',
      studentId: 'STU005',
      location: { lat: 40.7132, lng: -74.0057 },
      attendanceStatus: 'absent',
      currentClass: 'CHEM205',
      lastSeen: new Date(Date.now() - 3600000)?.toISOString(),
      emergencyStatus: null,
      building: 'cafeteria',
      floor: 1,
      room: 'Main Hall'
    },
    {
      id: 6,
      name: 'Emily Davis',
      studentId: 'STU006',
      location: { lat: 40.7126, lng: -74.0062 },
      attendanceStatus: 'present',
      currentClass: 'CS101',
      lastSeen: new Date(Date.now() - 240000)?.toISOString(),
      emergencyStatus: null,
      building: 'main',
      floor: 1,
      room: '102C'
    }
  ]);

  useEffect(() => {
    // Simulate real-time location updates
    const interval = setInterval(() => {
      setStudents(prevStudents => 
        prevStudents?.map(student => ({
          ...student,
          location: {
            lat: student?.location?.lat + (Math.random() - 0.5) * 0.0001,
            lng: student?.location?.lng + (Math.random() - 0.5) * 0.0001
          },
          lastSeen: Math.random() > 0.8 ? new Date()?.toISOString() : student?.lastSeen
        }))
      );
      setLastUpdate(new Date());
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleToggleEmergencyMode = () => {
    setEmergencyMode(!emergencyMode);
    if (!emergencyMode) {
      // Entering emergency mode
      console.log('Emergency mode activated');
    } else {
      // Exiting emergency mode
      console.log('Emergency mode deactivated');
    }
  };

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleRefreshData = () => {
    setIsLoading(true);
    // Simulate data refresh
    setTimeout(() => {
      setLastUpdate(new Date());
      setIsLoading(false);
    }, 1000);
  };

  const handleEmergencyAlert = (alert) => {
    console.log('Broadcasting emergency alert:', alert);
    // In a real app, this would send the alert to all students
  };

  const handleSendMessage = (student) => {
    console.log('Sending message to student:', student?.name);
    // In a real app, this would open a messaging interface
  };

  const handleTrackStudent = (student) => {
    setSelectedStudent(student);
    console.log('Tracking student:', student?.name);
  };

  // Filter students based on current filters
  const filteredStudents = students?.filter(student => {
    if (filters?.searchQuery && !student?.name?.toLowerCase()?.includes(filters?.searchQuery?.toLowerCase())) {
      return false;
    }
    if (filters?.classFilter && student?.currentClass !== filters?.classFilter) {
      return false;
    }
    if (filters?.statusFilter && student?.attendanceStatus !== filters?.statusFilter) {
      return false;
    }
    if (filters?.buildingFilter && student?.building !== filters?.buildingFilter) {
      return false;
    }
    if (filters?.emergencyOnly && !student?.emergencyStatus) {
      return false;
    }
    return true;
  });

  const emergencyCount = students?.filter(s => s?.emergencyStatus)?.length;
  const presentCount = students?.filter(s => s?.attendanceStatus === 'present')?.length;
  const lateCount = students?.filter(s => s?.attendanceStatus === 'late')?.length;

  return (
    <div className="min-h-screen bg-background">
      <Header userRole="admin" onToggleSidebar={() => {}} />
      <EmergencyAlertBanner userRole="admin" />
      <div className="pt-16">
        {/* Dashboard Header */}
        <div className="bg-card border-b border-border p-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Live Location Dashboard</h1>
                <p className="text-muted-foreground">
                  Real-time campus monitoring and emergency coordination
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Last updated</div>
                  <div className="text-sm font-medium text-foreground">
                    {lastUpdate?.toLocaleTimeString()}
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  onClick={handleRefreshData}
                  loading={isLoading}
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                >
                  Refresh
                </Button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-success/10 border border-success/20 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">Present</span>
                </div>
                <div className="text-2xl font-bold text-success mt-1">{presentCount}</div>
              </div>
              
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="Clock" size={16} className="text-warning" />
                  <span className="text-sm font-medium text-warning">Late</span>
                </div>
                <div className="text-2xl font-bold text-warning mt-1">{lateCount}</div>
              </div>
              
              <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="AlertTriangle" size={16} className="text-error" />
                  <span className="text-sm font-medium text-error">Emergencies</span>
                </div>
                <div className="text-2xl font-bold text-error mt-1">{emergencyCount}</div>
              </div>
              
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} className="text-primary" />
                  <span className="text-sm font-medium text-primary">Total</span>
                </div>
                <div className="text-2xl font-bold text-primary mt-1">{students?.length}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto p-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Left Column - Filters and Student List */}
            <div className="lg:col-span-1 space-y-6">
              <LocationFilters
                filters={filters}
                onFiltersChange={handleFiltersChange}
                emergencyMode={emergencyMode}
                onToggleEmergencyMode={handleToggleEmergencyMode}
                onRefreshData={handleRefreshData}
              />
              
              <StudentLocationList
                students={filteredStudents}
                selectedStudent={selectedStudent}
                onStudentSelect={handleStudentSelect}
                onSendMessage={handleSendMessage}
                onTrackStudent={handleTrackStudent}
              />
            </div>

            {/* Center Column - Map */}
            <div className="lg:col-span-2">
              <div className="h-[600px] lg:h-[700px]">
                <MapView
                  students={filteredStudents}
                  selectedStudent={selectedStudent}
                  onStudentSelect={handleStudentSelect}
                  emergencyMode={emergencyMode}
                  filters={filters}
                  onEmergencyAlert={handleEmergencyAlert}
                />
              </div>
            </div>

            {/* Right Column - Analytics and Emergency */}
            <div className="lg:col-span-1 space-y-6">
              <LocationAnalytics
                students={filteredStudents}
                timeRange={filters?.timeRange}
              />
              
              <EmergencyCoordination
                emergencyMode={emergencyMode}
                onToggleEmergencyMode={handleToggleEmergencyMode}
                onBroadcastAlert={handleEmergencyAlert}
                students={students}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveLocationDashboard;