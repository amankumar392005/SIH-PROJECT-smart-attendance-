import React from 'react';
import Icon from '../../../components/AppIcon';

const AttendanceOverviewCard = ({ attendanceData }) => {
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-success';
    if (percentage >= 75) return 'text-warning';
    return 'text-error';
  };

  const getAttendanceStatus = (percentage) => {
    if (percentage >= 85) return 'Excellent';
    if (percentage >= 75) return 'Good';
    return 'Critical';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover-lift">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Attendance Overview</h3>
        <div className="p-2 bg-primary/10 rounded-lg">
          <Icon name="Calendar" size={20} className="text-primary" />
        </div>
      </div>
      <div className="space-y-4">
        {/* Overall Attendance */}
        <div className="text-center">
          <div className={`text-3xl font-bold ${getAttendanceColor(attendanceData?.overall)}`}>
            {attendanceData?.overall}%
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            Overall Attendance ({getAttendanceStatus(attendanceData?.overall)})
          </p>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div 
            className={`h-full transition-all duration-500 ${
              attendanceData?.overall >= 85 ? 'bg-success' :
              attendanceData?.overall >= 75 ? 'bg-warning' : 'bg-error'
            }`}
            style={{ width: `${attendanceData?.overall}%` }}
          ></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 pt-2">
          <div className="text-center">
            <div className="text-lg font-semibold text-success">{attendanceData?.present}</div>
            <p className="text-xs text-muted-foreground">Present</p>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-error">{attendanceData?.absent}</div>
            <p className="text-xs text-muted-foreground">Absent</p>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-warning">{attendanceData?.late}</div>
            <p className="text-xs text-muted-foreground">Late</p>
          </div>
        </div>

        {/* Warning Alert */}
        {attendanceData?.overall < 75 && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-3 mt-4">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-error mt-0.5" />
              <div>
                <p className="text-sm font-medium text-error">Attendance Warning</p>
                <p className="text-xs text-error/80 mt-1">
                  Your attendance is below 75%. You need {75 - attendanceData?.overall}% more to meet requirements.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AttendanceOverviewCard;