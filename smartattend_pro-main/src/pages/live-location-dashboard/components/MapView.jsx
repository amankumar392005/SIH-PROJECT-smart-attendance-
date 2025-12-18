import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const MapView = ({ 
  students, 
  selectedStudent, 
  onStudentSelect, 
  emergencyMode, 
  filters,
  onEmergencyAlert 
}) => {
  const [mapCenter, setMapCenter] = useState({ lat: 40.7128, lng: -74.0060 });
  const [zoomLevel, setZoomLevel] = useState(15);
  const [viewMode, setViewMode] = useState('satellite'); // satellite, roadmap, hybrid

  const getMarkerColor = (student) => {
    if (emergencyMode && student?.emergencyStatus) return '#EF4444';
    if (student?.attendanceStatus === 'present') return '#10B981';
    if (student?.attendanceStatus === 'late') return '#F59E0B';
    return '#6B7280';
  };

  const getStudentStatusIcon = (student) => {
    if (student?.emergencyStatus) return 'AlertTriangle';
    if (student?.attendanceStatus === 'present') return 'CheckCircle';
    if (student?.attendanceStatus === 'late') return 'Clock';
    return 'User';
  };

  const handleMapClick = (event) => {
    // Handle map clicks for emergency coordination
    if (emergencyMode) {
      const clickedLocation = {
        lat: event?.latLng?.lat(),
        lng: event?.latLng?.lng()
      };
      console.log('Emergency coordination point:', clickedLocation);
    }
  };

  const filteredStudents = students?.filter(student => {
    if (filters?.classFilter && student?.currentClass !== filters?.classFilter) return false;
    if (filters?.statusFilter && student?.attendanceStatus !== filters?.statusFilter) return false;
    if (filters?.emergencyOnly && !student?.emergencyStatus) return false;
    return true;
  });

  return (
    <div className="relative w-full h-full bg-card rounded-lg overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 left-4 z-10 flex flex-col space-y-2">
        <div className="bg-card border border-border rounded-lg p-2 elevation-2">
          <div className="flex space-x-1">
            <Button
              variant={viewMode === 'roadmap' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('roadmap')}
            >
              Map
            </Button>
            <Button
              variant={viewMode === 'satellite' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('satellite')}
            >
              Satellite
            </Button>
            <Button
              variant={viewMode === 'hybrid' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('hybrid')}
            >
              Hybrid
            </Button>
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-2 elevation-2">
          <div className="flex flex-col space-y-1">
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setZoomLevel(prev => Math.min(prev + 1, 20))}
              iconName="Plus"
              iconSize={14}
            />
            <Button
              variant="ghost"
              size="xs"
              onClick={() => setZoomLevel(prev => Math.max(prev - 1, 10))}
              iconName="Minus"
              iconSize={14}
            />
          </div>
        </div>
      </div>
      {/* Emergency Controls */}
      {emergencyMode && (
        <div className="absolute top-4 right-4 z-10">
          <div className="bg-error/10 border border-error/20 rounded-lg p-3 elevation-2">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="AlertTriangle" size={16} className="text-error" />
              <span className="text-sm font-medium text-error">Emergency Mode</span>
            </div>
            <Button
              variant="destructive"
              size="sm"
              onClick={onEmergencyAlert}
              iconName="Megaphone"
              iconPosition="left"
              iconSize={14}
            >
              Broadcast Alert
            </Button>
          </div>
        </div>
      )}
      {/* Map Container */}
      <div className="w-full h-full relative">
        <iframe
          width="100%"
          height="100%"
          loading="lazy"
          title="Campus Live Location Map"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${mapCenter?.lat},${mapCenter?.lng}&z=${zoomLevel}&t=${viewMode === 'satellite' ? 'k' : 'm'}&output=embed`}
          className="border-0"
        />

        {/* Student Markers Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {filteredStudents?.map((student) => (
            <div
              key={student?.id}
              className="absolute pointer-events-auto cursor-pointer transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${((student?.location?.lng - mapCenter?.lng) * 1000000 + 50)}%`,
                top: `${(50 - (student?.location?.lat - mapCenter?.lat) * 1000000)}%`
              }}
              onClick={() => onStudentSelect(student)}
            >
              <div className={`relative ${selectedStudent?.id === student?.id ? 'scale-125' : ''} transition-transform duration-200`}>
                <div
                  className="w-6 h-6 rounded-full border-2 border-white flex items-center justify-center elevation-2"
                  style={{ backgroundColor: getMarkerColor(student) }}
                >
                  <Icon 
                    name={getStudentStatusIcon(student)} 
                    size={12} 
                    color="white" 
                  />
                </div>
                
                {/* Student Info Popup */}
                {selectedStudent?.id === student?.id && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 bg-card border border-border rounded-lg p-2 elevation-3 min-w-max">
                    <div className="text-xs font-medium text-card-foreground">
                      {student?.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {student?.currentClass || 'No class'}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Last seen: {student?.lastSeen}
                    </div>
                    {student?.emergencyStatus && (
                      <div className="text-xs text-error font-medium">
                        Emergency Alert Active
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Map Legend */}
      <div className="absolute bottom-4 left-4 z-10">
        <div className="bg-card border border-border rounded-lg p-3 elevation-2">
          <h4 className="text-xs font-medium text-card-foreground mb-2">Legend</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <span className="text-xs text-muted-foreground">Present</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <span className="text-xs text-muted-foreground">Late</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
              <span className="text-xs text-muted-foreground">Absent</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-error"></div>
              <span className="text-xs text-muted-foreground">Emergency</span>
            </div>
          </div>
        </div>
      </div>
      {/* Student Count */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="bg-card border border-border rounded-lg p-2 elevation-2">
          <div className="text-xs text-muted-foreground">
            Showing {filteredStudents?.length} of {students?.length} students
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapView;