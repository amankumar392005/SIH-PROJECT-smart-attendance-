import React from 'react';
import Icon from '../../../components/AppIcon';

const SubjectWiseAttendance = ({ subjects }) => {
  const getSubjectIcon = (subject) => {
    const iconMap = {
      'Computer Science': 'Monitor',
      'Mathematics': 'Calculator',
      'Physics': 'Atom',
      'Chemistry': 'TestTube',
      'English': 'BookOpen',
      'History': 'Clock',
      'Biology': 'Microscope'
    };
    return iconMap?.[subject] || 'Book';
  };

  const getAttendanceColor = (percentage) => {
    if (percentage >= 85) return 'bg-success';
    if (percentage >= 75) return 'bg-warning';
    return 'bg-error';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground">Subject-wise Attendance</h3>
        <Icon name="BarChart3" size={20} className="text-muted-foreground" />
      </div>
      <div className="space-y-4">
        {subjects?.map((subject, index) => (
          <div key={index} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-muted rounded-lg">
                  <Icon name={getSubjectIcon(subject?.name)} size={16} className="text-muted-foreground" />
                </div>
                <div>
                  <p className="font-medium text-sm text-card-foreground">{subject?.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {subject?.attended}/{subject?.total} classes
                  </p>
                </div>
              </div>
              <div className={`text-sm font-semibold ${
                subject?.percentage >= 85 ? 'text-success' :
                subject?.percentage >= 75 ? 'text-warning' : 'text-error'
              }`}>
                {subject?.percentage}%
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full transition-all duration-500 ${getAttendanceColor(subject?.percentage)}`}
                style={{ width: `${subject?.percentage}%` }}
              ></div>
            </div>

            {/* Next Class Info */}
            {subject?.nextClass && (
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <Icon name="Clock" size={12} />
                <span>Next: {subject?.nextClass}</span>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="mt-4 pt-4 border-t border-border">
        <button 
          onClick={() => window.location.href = '/attendance-records'}
          className="w-full text-sm text-primary hover:text-primary/80 font-medium transition-colors"
        >
          View Detailed Records
        </button>
      </div>
    </div>
  );
};

export default SubjectWiseAttendance;