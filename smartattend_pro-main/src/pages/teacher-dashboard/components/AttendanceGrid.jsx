import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const AttendanceGrid = ({ students, onUpdateAttendance, onBulkUpdate, selectedDate }) => {
  const [selectedStudents, setSelectedStudents] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status) => {
    switch (status) {
      case 'present': return 'bg-success text-success-foreground';
      case 'absent': return 'bg-error text-error-foreground';
      case 'late': return 'bg-warning text-warning-foreground';
      case 'excused': return 'bg-secondary text-secondary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'present': return 'Check';
      case 'absent': return 'X';
      case 'late': return 'Clock';
      case 'excused': return 'FileText';
      default: return 'Minus';
    }
  };

  const filteredStudents = students?.filter(student => {
    const matchesSearch = student?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         student?.rollNumber?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesFilter = filterStatus === 'all' || student?.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleSelectAll = () => {
    if (selectedStudents?.size === filteredStudents?.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(filteredStudents.map(s => s.id)));
    }
  };

  const handleStudentSelect = (studentId) => {
    const newSelected = new Set(selectedStudents);
    if (newSelected?.has(studentId)) {
      newSelected?.delete(studentId);
    } else {
      newSelected?.add(studentId);
    }
    setSelectedStudents(newSelected);
  };

  const handleBulkStatusUpdate = (status) => {
    const updates = Array.from(selectedStudents)?.map(studentId => ({
      studentId,
      status,
      timestamp: new Date()?.toISOString()
    }));
    onBulkUpdate(updates);
    setSelectedStudents(new Set());
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      {/* Header Controls */}
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-3 sm:space-y-0">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-semibold text-card-foreground">
              Attendance for {selectedDate}
            </h3>
            <span className="text-sm text-muted-foreground">
              {filteredStudents?.length} students
            </span>
          </div>
          
          <div className="flex items-center space-x-2">
            <Input
              type="search"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-48"
            />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-2 border border-border rounded-lg text-sm bg-background"
            >
              <option value="all">All Status</option>
              <option value="present">Present</option>
              <option value="absent">Absent</option>
              <option value="late">Late</option>
              <option value="excused">Excused</option>
            </select>
          </div>
        </div>

        {/* Bulk Actions */}
        {selectedStudents?.size > 0 && (
          <div className="flex items-center justify-between mt-3 p-3 bg-primary/10 rounded-lg">
            <span className="text-sm font-medium text-primary">
              {selectedStudents?.size} students selected
            </span>
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkStatusUpdate('present')}
                iconName="Check"
                iconSize={14}
              >
                Mark Present
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkStatusUpdate('absent')}
                iconName="X"
                iconSize={14}
              >
                Mark Absent
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSelectedStudents(new Set())}
                iconName="X"
                iconSize={14}
              >
                Clear
              </Button>
            </div>
          </div>
        )}
      </div>
      {/* Attendance Grid */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-3">
                <input
                  type="checkbox"
                  checked={selectedStudents?.size === filteredStudents?.length && filteredStudents?.length > 0}
                  onChange={handleSelectAll}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-3 text-sm font-medium text-muted-foreground">Student</th>
              <th className="text-left p-3 text-sm font-medium text-muted-foreground">Roll No.</th>
              <th className="text-center p-3 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-center p-3 text-sm font-medium text-muted-foreground">Time</th>
              <th className="text-center p-3 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredStudents?.map((student) => (
              <tr key={student?.id} className="border-t border-border hover:bg-muted/30">
                <td className="p-3">
                  <input
                    type="checkbox"
                    checked={selectedStudents?.has(student?.id)}
                    onChange={() => handleStudentSelect(student?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-primary">
                        {student?.name?.split(' ')?.map(n => n?.[0])?.join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-sm text-card-foreground">{student?.name}</div>
                      <div className="text-xs text-muted-foreground">{student?.email}</div>
                    </div>
                  </div>
                </td>
                <td className="p-3 text-sm text-card-foreground">{student?.rollNumber}</td>
                <td className="p-3 text-center">
                  <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(student?.status)}`}>
                    <Icon name={getStatusIcon(student?.status)} size={12} />
                    <span className="capitalize">{student?.status}</span>
                  </span>
                </td>
                <td className="p-3 text-center text-sm text-muted-foreground">
                  {student?.timestamp || '--:--'}
                </td>
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center space-x-1">
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onUpdateAttendance(student?.id, 'present')}
                      iconName="Check"
                      iconSize={12}
                      className="text-success hover:bg-success/10"
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onUpdateAttendance(student?.id, 'absent')}
                      iconName="X"
                      iconSize={12}
                      className="text-error hover:bg-error/10"
                    />
                    <Button
                      variant="ghost"
                      size="xs"
                      onClick={() => onUpdateAttendance(student?.id, 'late')}
                      iconName="Clock"
                      iconSize={12}
                      className="text-warning hover:bg-warning/10"
                    />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredStudents?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-3" />
          <h3 className="text-lg font-medium text-card-foreground mb-2">No students found</h3>
          <p className="text-sm text-muted-foreground">
            {searchTerm ? 'Try adjusting your search terms' : 'No students enrolled in this class'}
          </p>
        </div>
      )}
    </div>
  );
};

export default AttendanceGrid;