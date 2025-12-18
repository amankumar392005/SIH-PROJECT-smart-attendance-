import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ClassOverviewCard = ({ classData, onViewDetails, onMarkAttendance }) => {
  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'text-success';
    if (percentage >= 75) return 'text-warning';
    return 'text-error';
  };

  const getAttendanceBackground = (percentage) => {
    if (percentage >= 85) return 'bg-success/10';
    if (percentage >= 75) return 'bg-warning/10';
    return 'bg-error/10';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 hover-lift transition-all duration-200">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-card-foreground mb-1">
            {classData?.subject}
          </h3>
          <p className="text-sm text-muted-foreground mb-2">
            {classData?.code} • {classData?.section}
          </p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span className="flex items-center space-x-1">
              <Icon name="Users" size={14} />
              <span>{classData?.enrolledStudents} students</span>
            </span>
            <span className="flex items-center space-x-1">
              <Icon name="Clock" size={14} />
              <span>{classData?.schedule}</span>
            </span>
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-xs font-medium ${getAttendanceBackground(classData?.attendancePercentage)} ${getAttendanceColor(classData?.attendancePercentage)}`}>
          {classData?.attendancePercentage}% Avg
        </div>
      </div>
      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-card-foreground">Today's Attendance</span>
          <span className="text-sm font-medium text-card-foreground">
            {classData?.todayPresent}/{classData?.enrolledStudents}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${(classData?.todayPresent / classData?.enrolledStudents) * 100}%` }}
          ></div>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Calendar" size={12} />
          <span>Last updated: {classData?.lastUpdated}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(classData?.id)}
            iconName="Eye"
            iconPosition="left"
            iconSize={14}
          >
            View
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onMarkAttendance(classData?.id)}
            iconName="CheckSquare"
            iconPosition="left"
            iconSize={14}
          >
            Mark
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ClassOverviewCard;