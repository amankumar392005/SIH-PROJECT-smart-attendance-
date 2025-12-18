import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StudentLocationList = ({ 
  students, 
  selectedStudent, 
  onStudentSelect, 
  onSendMessage,
  onTrackStudent 
}) => {
  const [sortBy, setSortBy] = useState('name'); // name, distance, time, status
  const [sortOrder, setSortOrder] = useState('asc');

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'text-success';
      case 'late': return 'text-warning';
      case 'absent': return 'text-muted-foreground';
      default: return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return 'CheckCircle';
      case 'late': return 'Clock';
      case 'absent': return 'XCircle';
      default: return 'User';
    }
  };

  const getDistanceFromCampus = (location) => {
    // Mock distance calculation
    const campusCenter = { lat: 40.7128, lng: -74.0060 };
    const distance = Math.random() * 1000; // Mock distance in meters
    return distance < 1000 ? `${Math.round(distance)}m` : `${(distance / 1000)?.toFixed(1)}km`;
  };

  const sortedStudents = [...students]?.sort((a, b) => {
    let aValue, bValue;
    
    switch (sortBy) {
      case 'name':
        aValue = a?.name?.toLowerCase();
        bValue = b?.name?.toLowerCase();
        break;
      case 'distance':
        aValue = parseFloat(getDistanceFromCampus(a?.location));
        bValue = parseFloat(getDistanceFromCampus(b?.location));
        break;
      case 'time':
        aValue = new Date(a.lastSeen)?.getTime();
        bValue = new Date(b.lastSeen)?.getTime();
        break;
      case 'status':
        const statusOrder = { present: 1, late: 2, absent: 3 };
        aValue = statusOrder?.[a?.attendanceStatus] || 4;
        bValue = statusOrder?.[b?.attendanceStatus] || 4;
        break;
      default:
        aValue = a?.name?.toLowerCase();
        bValue = b?.name?.toLowerCase();
    }

    if (sortOrder === 'asc') {
      return aValue < bValue ? -1 : aValue > bValue ? 1 : 0;
    } else {
      return aValue > bValue ? -1 : aValue < bValue ? 1 : 0;
    }
  });

  const handleSort = (newSortBy) => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  const formatLastSeen = (timestamp) => {
    const now = new Date();
    const lastSeen = new Date(timestamp);
    const diffMinutes = Math.floor((now - lastSeen) / 60000);
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return lastSeen?.toLocaleDateString();
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden elevation-1">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2">
            <Icon name="Users" size={20} />
            <span>Student Locations</span>
            <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
              {students?.length}
            </span>
          </h3>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center space-x-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <div className="flex space-x-1">
            {[
              { key: 'name', label: 'Name', icon: 'User' },
              { key: 'distance', label: 'Distance', icon: 'MapPin' },
              { key: 'time', label: 'Time', icon: 'Clock' },
              { key: 'status', label: 'Status', icon: 'Activity' }
            ]?.map((sort) => (
              <Button
                key={sort?.key}
                variant={sortBy === sort?.key ? 'default' : 'ghost'}
                size="xs"
                onClick={() => handleSort(sort?.key)}
                iconName={sort?.icon}
                iconPosition="left"
                iconSize={12}
              >
                {sort?.label}
                {sortBy === sort?.key && (
                  <Icon 
                    name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                    size={12} 
                    className="ml-1"
                  />
                )}
              </Button>
            ))}
          </div>
        </div>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {sortedStudents?.map((student) => (
          <div
            key={student?.id}
            className={`p-4 border-b border-border cursor-pointer transition-colors duration-200 hover:bg-muted/50 ${
              selectedStudent?.id === student?.id ? 'bg-primary/10 border-l-4 border-l-primary' : ''
            }`}
            onClick={() => onStudentSelect(student)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                <div className="relative">
                  <div className="w-10 h-10 bg-muted rounded-full flex items-center justify-center">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                  </div>
                  {student?.emergencyStatus && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-error rounded-full flex items-center justify-center">
                      <Icon name="AlertTriangle" size={10} color="white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-1">
                    <h4 className="font-medium text-sm text-card-foreground truncate">
                      {student?.name}
                    </h4>
                    <Icon 
                      name={getStatusIcon(student?.attendanceStatus)} 
                      size={14} 
                      className={getStatusColor(student?.attendanceStatus)}
                    />
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center space-x-1">
                      <Icon name="MapPin" size={12} />
                      <span>{getDistanceFromCampus(student?.location)}</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} />
                      <span>{formatLastSeen(student?.lastSeen)}</span>
                    </span>
                    {student?.currentClass && (
                      <span className="flex items-center space-x-1">
                        <Icon name="BookOpen" size={12} />
                        <span>{student?.currentClass}</span>
                      </span>
                    )}
                  </div>

                  {student?.emergencyStatus && (
                    <div className="mt-1 text-xs text-error font-medium">
                      Emergency Alert: {student?.emergencyStatus}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-1 ml-2">
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onTrackStudent(student);
                  }}
                  iconName="Navigation"
                  iconSize={12}
                  title="Track student"
                />
                
                <Button
                  variant="ghost"
                  size="xs"
                  onClick={(e) => {
                    e?.stopPropagation();
                    onSendMessage(student);
                  }}
                  iconName="MessageCircle"
                  iconSize={12}
                  title="Send message"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {students?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-card-foreground mb-2">No Students Found</h4>
          <p className="text-sm text-muted-foreground">
            No students match the current filters or are currently active.
          </p>
        </div>
      )}
    </div>
  );
};

export default StudentLocationList;