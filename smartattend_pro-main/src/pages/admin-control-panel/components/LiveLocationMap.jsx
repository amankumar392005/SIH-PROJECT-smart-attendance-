import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const LiveLocationMap = () => {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mapView, setMapView] = useState('campus');
  const [emergencyMode, setEmergencyMode] = useState(false);

  const studentLocations = [
    {
      id: 'STU001',
      name: 'John Doe',
      location: { lat: 40.7128, lng: -74.0060 },
      building: 'Computer Science Building',
      room: 'Room 101',
      status: 'in-class',
      lastUpdate: new Date(Date.now() - 300000),
      batteryLevel: 85
    },
    {
      id: 'STU002',
      name: 'Jane Smith',
      location: { lat: 40.7130, lng: -74.0058 },
      building: 'Mathematics Building',
      room: 'Room 205',
      status: 'in-class',
      lastUpdate: new Date(Date.now() - 120000),
      batteryLevel: 92
    },
    {
      id: 'STU003',
      name: 'Mike Johnson',
      location: { lat: 40.7125, lng: -74.0065 },
      building: 'Library',
      room: 'Study Hall',
      status: 'studying',
      lastUpdate: new Date(Date.now() - 600000),
      batteryLevel: 45
    },
    {
      id: 'STU004',
      name: 'Sarah Wilson',
      location: { lat: 40.7135, lng: -74.0055 },
      building: 'Student Center',
      room: 'Cafeteria',
      status: 'break',
      lastUpdate: new Date(Date.now() - 180000),
      batteryLevel: 78
    }
  ];

  const getStatusColor = (status) => {
    const colors = {
      'in-class': 'text-success bg-success/10',
      'studying': 'text-primary bg-primary/10',
      'break': 'text-warning bg-warning/10',
      'offline': 'text-muted-foreground bg-muted',
      'emergency': 'text-error bg-error/10'
    };
    return colors?.[status] || colors?.offline;
  };

  const getStatusIcon = (status) => {
    const icons = {
      'in-class': 'BookOpen',
      'studying': 'Book',
      'break': 'Coffee',
      'offline': 'WifiOff',
      'emergency': 'AlertTriangle'
    };
    return icons?.[status] || 'MapPin';
  };

  const handleEmergencyBroadcast = () => {
    setEmergencyMode(true);
    console.log('Emergency broadcast activated');
    // Simulate emergency broadcast
    setTimeout(() => {
      setEmergencyMode(false);
    }, 5000);
  };

  const formatLastUpdate = (timestamp) => {
    const diff = Date.now() - timestamp?.getTime();
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    return `${Math.floor(minutes / 60)}h ago`;
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Live Location Tracking</h3>
          <div className="flex items-center space-x-2">
            <select
              value={mapView}
              onChange={(e) => setMapView(e?.target?.value)}
              className="px-3 py-1 border border-border rounded-md text-sm bg-background"
            >
              <option value="campus">Campus View</option>
              <option value="building">Building View</option>
              <option value="satellite">Satellite View</option>
            </select>
            <Button 
              variant={emergencyMode ? "destructive" : "outline"} 
              size="sm" 
              iconName="AlertTriangle"
              onClick={handleEmergencyBroadcast}
              disabled={emergencyMode}
            >
              {emergencyMode ? 'Broadcasting...' : 'Emergency Alert'}
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <div className="bg-muted rounded-lg overflow-hidden" style={{ height: '400px' }}>
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Campus Live Location Map"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=40.7128,-74.0060&z=16&output=embed"
                className="border-0"
              />
              
              {/* Map Overlay Controls */}
              <div className="absolute top-4 left-4 bg-card border border-border rounded-lg p-2 shadow-lg">
                <div className="flex items-center space-x-2 text-sm">
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                  <span>Active ({studentLocations?.filter(s => s?.status !== 'offline')?.length})</span>
                </div>
              </div>
            </div>
          </div>

          {/* Student List */}
          <div className="space-y-3">
            <h4 className="font-medium text-card-foreground">Active Students</h4>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {studentLocations?.map((student) => (
                <div
                  key={student?.id}
                  className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                    selectedStudent?.id === student?.id
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                  }`}
                  onClick={() => setSelectedStudent(student)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h5 className="font-medium text-sm text-card-foreground">{student?.name}</h5>
                      <p className="text-xs text-muted-foreground">{student?.id}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(student?.status)}`}>
                      {student?.status}
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="MapPin" size={12} />
                      <span>{student?.building}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="Clock" size={12} />
                      <span>{formatLastUpdate(student?.lastUpdate)}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <Icon name="Battery" size={12} />
                      <span>{student?.batteryLevel}%</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* Selected Student Details */}
      {selectedStudent && (
        <div className="p-6 bg-muted/30">
          <h4 className="font-medium text-card-foreground mb-3">Student Details</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-card-foreground">Location Info</h5>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Building: {selectedStudent?.building}</div>
                <div>Room: {selectedStudent?.room}</div>
                <div>Coordinates: {selectedStudent?.location?.lat?.toFixed(4)}, {selectedStudent?.location?.lng?.toFixed(4)}</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-card-foreground">Status</h5>
              <div className="text-sm text-muted-foreground space-y-1">
                <div>Current: {selectedStudent?.status}</div>
                <div>Last Update: {formatLastUpdate(selectedStudent?.lastUpdate)}</div>
                <div>Battery: {selectedStudent?.batteryLevel}%</div>
              </div>
            </div>
            
            <div className="space-y-2">
              <h5 className="text-sm font-medium text-card-foreground">Actions</h5>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="xs" iconName="MessageSquare">
                  Message
                </Button>
                <Button variant="outline" size="xs" iconName="Phone">
                  Call
                </Button>
                <Button variant="outline" size="xs" iconName="AlertTriangle">
                  Alert
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LiveLocationMap;