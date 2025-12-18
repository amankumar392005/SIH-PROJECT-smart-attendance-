import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const UserManagementPanel = () => {
  const [activeTab, setActiveTab] = useState('students');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState(new Set());

  const users = {
    students: [
      {
        id: 'STU001',
        name: 'John Doe',
        email: 'john.doe@college.edu',
        department: 'Computer Science',
        year: '3rd Year',
        status: 'active',
        lastLogin: '2025-09-11 14:30:00',
        attendanceRate: 92
      },
      {
        id: 'STU002',
        name: 'Jane Smith',
        email: 'jane.smith@college.edu',
        department: 'Mathematics',
        year: '2nd Year',
        status: 'active',
        lastLogin: '2025-09-11 13:15:00',
        attendanceRate: 88
      },
      {
        id: 'STU003',
        name: 'Mike Johnson',
        email: 'mike.johnson@college.edu',
        department: 'Physics',
        year: '4th Year',
        status: 'suspended',
        lastLogin: '2025-09-10 16:45:00',
        attendanceRate: 65
      }
    ],
    teachers: [
      {
        id: 'TCH001',
        name: 'Dr. Sarah Wilson',
        email: 'sarah.wilson@college.edu',
        department: 'Computer Science',
        subjects: ['Data Structures', 'Algorithms'],
        status: 'active',
        lastLogin: '2025-09-11 15:00:00',
        classesManaged: 8
      },
      {
        id: 'TCH002',
        name: 'Prof. Robert Brown',
        email: 'robert.brown@college.edu',
        department: 'Mathematics',
        subjects: ['Calculus', 'Linear Algebra'],
        status: 'active',
        lastLogin: '2025-09-11 12:30:00',
        classesManaged: 6
      }
    ],
    counselors: [
      {
        id: 'CNS001',
        name: 'Dr. Emily Davis',
        email: 'emily.davis@college.edu',
        department: 'Student Affairs',
        specialization: 'Academic Counseling',
        status: 'active',
        lastLogin: '2025-09-11 11:20:00',
        studentsAssigned: 45
      }
    ]
  };

  const getStatusColor = (status) => {
    const colors = {
      active: 'text-success bg-success/10',
      inactive: 'text-warning bg-warning/10',
      suspended: 'text-error bg-error/10',
      pending: 'text-primary bg-primary/10'
    };
    return colors?.[status] || colors?.active;
  };

  const handleUserSelect = (userId) => {
    const newSelected = new Set(selectedUsers);
    if (newSelected?.has(userId)) {
      newSelected?.delete(userId);
    } else {
      newSelected?.add(userId);
    }
    setSelectedUsers(newSelected);
  };

  const handleBulkAction = (action) => {
    console.log(`Performing ${action} on users:`, Array.from(selectedUsers));
    setSelectedUsers(new Set());
  };

  const filteredUsers = users?.[activeTab]?.filter(user =>
    user?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.email?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
    user?.department?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  const renderUserRow = (user) => {
    const isSelected = selectedUsers?.has(user?.id);
    
    return (
      <tr key={user?.id} className={`border-t border-border hover:bg-muted/30 ${isSelected ? 'bg-primary/5' : ''}`}>
        <td className="p-4">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => handleUserSelect(user?.id)}
            className="rounded border-border"
          />
        </td>
        <td className="p-4">
          <div>
            <div className="font-medium text-card-foreground">{user?.name}</div>
            <div className="text-sm text-muted-foreground">{user?.email}</div>
          </div>
        </td>
        <td className="p-4 text-sm text-card-foreground">{user?.department}</td>
        <td className="p-4">
          {activeTab === 'students' && (
            <div>
              <div className="text-sm text-card-foreground">{user?.year}</div>
              <div className="text-xs text-muted-foreground">{user?.attendanceRate}% attendance</div>
            </div>
          )}
          {activeTab === 'teachers' && (
            <div>
              <div className="text-sm text-card-foreground">{user?.subjects?.join(', ')}</div>
              <div className="text-xs text-muted-foreground">{user?.classesManaged} classes</div>
            </div>
          )}
          {activeTab === 'counselors' && (
            <div>
              <div className="text-sm text-card-foreground">{user?.specialization}</div>
              <div className="text-xs text-muted-foreground">{user?.studentsAssigned} students</div>
            </div>
          )}
        </td>
        <td className="p-4">
          <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(user?.status)}`}>
            {user?.status?.charAt(0)?.toUpperCase() + user?.status?.slice(1)}
          </span>
        </td>
        <td className="p-4 text-sm text-muted-foreground">
          {new Date(user.lastLogin)?.toLocaleString()}
        </td>
        <td className="p-4">
          <div className="flex items-center space-x-1">
            <Button variant="ghost" size="xs" iconName="Edit">
              Edit
            </Button>
            <Button variant="ghost" size="xs" iconName="Eye">
              View
            </Button>
            <Button variant="ghost" size="xs" iconName="MoreHorizontal">
              More
            </Button>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-card-foreground">User Management</h3>
          <Button variant="default" iconName="Plus">
            Add User
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg">
          {['students', 'teachers', 'counselors']?.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab?.charAt(0)?.toUpperCase() + tab?.slice(1)}
            </button>
          ))}
        </div>

        {/* Search and Filters */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Input
              type="search"
              placeholder={`Search ${activeTab}...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e?.target?.value)}
              className="w-64"
            />
            <select className="px-3 py-2 border border-border rounded-md text-sm bg-background">
              <option value="all">All Departments</option>
              <option value="cs">Computer Science</option>
              <option value="math">Mathematics</option>
              <option value="physics">Physics</option>
            </select>
          </div>
          
          {selectedUsers?.size > 0 && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-primary font-medium">
                {selectedUsers?.size} selected
              </span>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('activate')}>
                Activate
              </Button>
              <Button variant="outline" size="sm" onClick={() => handleBulkAction('suspend')}>
                Suspend
              </Button>
              <Button variant="destructive" size="sm" onClick={() => handleBulkAction('delete')}>
                Delete
              </Button>
            </div>
          )}
        </div>
      </div>
      {/* User Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    if (e?.target?.checked) {
                      setSelectedUsers(new Set(filteredUsers.map(u => u.id)));
                    } else {
                      setSelectedUsers(new Set());
                    }
                  }}
                  className="rounded border-border"
                />
              </th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Name</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Department</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Details</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Last Login</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers?.map(renderUserRow)}
          </tbody>
        </table>
      </div>
      {filteredUsers?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-muted-foreground mx-auto mb-4" />
          <h4 className="text-lg font-medium text-card-foreground mb-2">No users found</h4>
          <p className="text-muted-foreground">Try adjusting your search criteria or add new users.</p>
        </div>
      )}
    </div>
  );
};

export default UserManagementPanel;