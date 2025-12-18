import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ClassFilter = ({ 
  selectedClass, 
  onClassChange, 
  selectedDate, 
  onDateChange, 
  statusFilter, 
  onStatusFilterChange,
  searchTerm,
  onSearchChange,
  onRefresh 
}) => {
  const classes = [
    { id: 'all', name: 'All Classes', code: 'ALL' },
    { id: 'cs101', name: 'Data Structures', code: 'CS101' },
    { id: 'cs102', name: 'Algorithms', code: 'CS102' },
    { id: 'cs201', name: 'Database Systems', code: 'CS201' },
    { id: 'cs301', name: 'Software Engineering', code: 'CS301' }
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'present', label: 'Present' },
    { value: 'absent', label: 'Absent' },
    { value: 'late', label: 'Late' },
    { value: 'excused', label: 'Excused' }
  ];

  const dateRangeOptions = [
    { value: 'today', label: 'Today' },
    { value: 'yesterday', label: 'Yesterday' },
    { value: 'this-week', label: 'This Week' },
    { value: 'last-week', label: 'Last Week' },
    { value: 'this-month', label: 'This Month' },
    { value: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="Filter" size={20} />
          <span>Filters & Search</span>
        </h3>
        <Button
          variant="outline"
          size="sm"
          onClick={onRefresh}
          iconName="RefreshCw"
          iconPosition="left"
          iconSize={14}
        >
          Refresh
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Class Selection */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Select Class
          </label>
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {classes?.map((cls) => (
              <option key={cls?.id} value={cls?.id}>
                {cls?.code} - {cls?.name}
              </option>
            ))}
          </select>
        </div>

        {/* Date Range */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Date Range
          </label>
          <select
            value={selectedDate}
            onChange={(e) => onDateChange(e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {dateRangeOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Attendance Status
          </label>
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e?.target?.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background text-card-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
          >
            {statusOptions?.map((option) => (
              <option key={option?.value} value={option?.value}>
                {option?.label}
              </option>
            ))}
          </select>
        </div>

        {/* Search */}
        <div>
          <label className="block text-sm font-medium text-card-foreground mb-2">
            Search Students
          </label>
          <div className="relative">
            <Input
              type="search"
              placeholder="Name or Roll Number..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="pl-10"
            />
            <Icon 
              name="Search" 
              size={16} 
              className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
          </div>
        </div>
      </div>
      {/* Active Filters Display */}
      <div className="mt-4 flex items-center space-x-2 flex-wrap">
        <span className="text-sm text-muted-foreground">Active filters:</span>
        
        {selectedClass !== 'all' && (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-primary/10 text-primary rounded-full text-xs">
            <span>Class: {classes?.find(c => c?.id === selectedClass)?.code}</span>
            <button onClick={() => onClassChange('all')}>
              <Icon name="X" size={12} />
            </button>
          </span>
        )}
        
        {statusFilter !== 'all' && (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-secondary/10 text-secondary rounded-full text-xs">
            <span>Status: {statusOptions?.find(s => s?.value === statusFilter)?.label}</span>
            <button onClick={() => onStatusFilterChange('all')}>
              <Icon name="X" size={12} />
            </button>
          </span>
        )}
        
        {searchTerm && (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-accent/10 text-accent rounded-full text-xs">
            <span>Search: "{searchTerm}"</span>
            <button onClick={() => onSearchChange('')}>
              <Icon name="X" size={12} />
            </button>
          </span>
        )}
        
        {selectedDate !== 'today' && (
          <span className="inline-flex items-center space-x-1 px-2 py-1 bg-success/10 text-success rounded-full text-xs">
            <span>Date: {dateRangeOptions?.find(d => d?.value === selectedDate)?.label}</span>
            <button onClick={() => onDateChange('today')}>
              <Icon name="X" size={12} />
            </button>
          </span>
        )}

        {(selectedClass !== 'all' || statusFilter !== 'all' || searchTerm || selectedDate !== 'today') && (
          <Button
            variant="ghost"
            size="xs"
            onClick={() => {
              onClassChange('all');
              onStatusFilterChange('all');
              onSearchChange('');
              onDateChange('today');
            }}
            className="text-xs"
          >
            Clear All
          </Button>
        )}
      </div>
    </div>
  );
};

export default ClassFilter;