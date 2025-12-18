import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProxyDetectionTable = () => {
  const [selectedRecords, setSelectedRecords] = useState(new Set());
  const [filterStatus, setFilterStatus] = useState('all');

  const flaggedRecords = [
    {
      id: 'PR001',
      studentName: 'John Doe',
      studentId: 'STU2024001',
      subject: 'Computer Science 101',
      timestamp: '2025-09-11 14:30:00',
      flagType: 'Device Mismatch',
      severity: 'high',
      location: 'Building A - Room 101',
      deviceFingerprint: 'Chrome-Windows-192.168.1.45',
      status: 'pending'
    },
    {
      id: 'PR002',
      studentName: 'Jane Smith',
      studentId: 'STU2024002',
      subject: 'Mathematics 201',
      timestamp: '2025-09-11 13:15:00',
      flagType: 'Location Anomaly',
      severity: 'medium',
      location: 'Building B - Room 205',
      deviceFingerprint: 'Safari-iOS-10.0.0.1',
      status: 'investigating'
    },
    {
      id: 'PR003',
      studentName: 'Mike Johnson',
      studentId: 'STU2024003',
      subject: 'Physics 301',
      timestamp: '2025-09-11 12:45:00',
      flagType: 'Multiple Scans',
      severity: 'high',
      location: 'Building C - Lab 1',
      deviceFingerprint: 'Firefox-Android-172.16.0.10',
      status: 'resolved'
    },
    {
      id: 'PR004',
      studentName: 'Sarah Wilson',
      studentId: 'STU2024004',
      subject: 'Chemistry 201',
      timestamp: '2025-09-11 11:20:00',
      flagType: 'Proxy Detection',
      severity: 'critical',
      location: 'Building D - Lab 3',
      deviceFingerprint: 'Edge-Windows-192.168.2.100',
      status: 'pending'
    }
  ];

  const getSeverityColor = (severity) => {
    const colors = {
      low: 'text-success bg-success/10',
      medium: 'text-warning bg-warning/10',
      high: 'text-error bg-error/10',
      critical: 'text-error bg-error/20 font-semibold'
    };
    return colors?.[severity] || colors?.medium;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-warning bg-warning/10',
      investigating: 'text-primary bg-primary/10',
      resolved: 'text-success bg-success/10',
      dismissed: 'text-muted-foreground bg-muted'
    };
    return colors?.[status] || colors?.pending;
  };

  const handleSelectRecord = (recordId) => {
    const newSelected = new Set(selectedRecords);
    if (newSelected?.has(recordId)) {
      newSelected?.delete(recordId);
    } else {
      newSelected?.add(recordId);
    }
    setSelectedRecords(newSelected);
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on records:`, Array.from(selectedRecords));
    setSelectedRecords(new Set());
  };

  const filteredRecords = filterStatus === 'all' 
    ? flaggedRecords 
    : flaggedRecords?.filter(record => record?.status === filterStatus);

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground">Proxy Detection Alerts</h3>
          <div className="flex items-center space-x-2">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-1 border border-border rounded-md text-sm bg-background"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="investigating">Investigating</option>
              <option value="resolved">Resolved</option>
            </select>
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
          </div>
        </div>

        {selectedRecords?.size > 0 && (
          <div className="flex items-center space-x-2 mb-4 p-3 bg-primary/5 rounded-lg">
            <span className="text-sm text-primary font-medium">
              {selectedRecords?.size} record(s) selected
            </span>
            <Button variant="outline" size="xs" onClick={() => handleBulkAction('investigate')}>
              Investigate
            </Button>
            <Button variant="outline" size="xs" onClick={() => handleBulkAction('dismiss')}>
              Dismiss
            </Button>
            <Button variant="destructive" size="xs" onClick={() => handleBulkAction('cancel')}>
              Cancel Attendance
            </Button>
          </div>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e?.target?.checked) {
                      setSelectedRecords(new Set(filteredRecords.map(r => r.id)));
                    } else {
                      setSelectedRecords(new Set());
                    }
                  }}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Student</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Subject</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Flag Type</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Severity</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Timestamp</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords?.map((record) => (
              <tr key={record?.id} className="border-t border-border hover:bg-muted/30">
                <td className="p-4">
                  <input
                    type="checkbox"
                    checked={selectedRecords?.has(record?.id)}
                    onChange={() => handleSelectRecord(record?.id)}
                    className="rounded border-border"
                  />
                </td>
                <td className="p-4">
                  <div>
                    <div className="font-medium text-card-foreground">{record?.studentName}</div>
                    <div className="text-sm text-muted-foreground">{record?.studentId}</div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm text-card-foreground">{record?.subject}</div>
                  <div className="text-xs text-muted-foreground">{record?.location}</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-2">
                    <Icon name="AlertTriangle" size={16} className="text-warning" />
                    <span className="text-sm text-card-foreground">{record?.flagType}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getSeverityColor(record?.severity)}`}>
                    {record?.severity?.toUpperCase()}
                  </span>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(record?.status)}`}>
                    {record?.status?.charAt(0)?.toUpperCase() + record?.status?.slice(1)}
                  </span>
                </td>
                <td className="p-4 text-sm text-muted-foreground">
                  {new Date(record.timestamp)?.toLocaleString()}
                </td>
                <td className="p-4">
                  <div className="flex items-center space-x-1">
                    <Button variant="ghost" size="xs" iconName="Eye">
                      View
                    </Button>
                    <Button variant="ghost" size="xs" iconName="MessageSquare">
                      Contact
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProxyDetectionTable;