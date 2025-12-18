import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';
import Input from '../../../components/ui/Input';

const LocationFilters = ({ 
  filters, 
  onFiltersChange, 
  emergencyMode, 
  onToggleEmergencyMode,
  onRefreshData 
}) => {
  const classOptions = [
    { value: '', label: 'All Classes' },
    { value: 'CS101', label: 'Computer Science 101' },
    { value: 'MATH201', label: 'Mathematics 201' },
    { value: 'PHYS301', label: 'Physics 301' },
    { value: 'ENG102', label: 'English 102' },
    { value: 'CHEM205', label: 'Chemistry 205' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'present', label: 'Present' },
    { value: 'late', label: 'Late' },
    { value: 'absent', label: 'Absent' }
  ];

  const buildingOptions = [
    { value: '', label: 'All Buildings' },
    { value: 'main', label: 'Main Building' },
    { value: 'science', label: 'Science Block' },
    { value: 'library', label: 'Library' },
    { value: 'cafeteria', label: 'Cafeteria' },
    { value: 'sports', label: 'Sports Complex' }
  ];

  const handleFilterChange = (key, value) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const clearAllFilters = () => {
    onFiltersChange({
      classFilter: '',
      statusFilter: '',
      buildingFilter: '',
      searchQuery: '',
      emergencyOnly: false,
      timeRange: '1h'
    });
  };

  const activeFiltersCount = Object.values(filters)?.filter(value => 
    value && value !== '' && value !== false && value !== '1h'
  )?.length;

  return (
    <div className="bg-card border border-border rounded-lg p-4 elevation-1">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="Filter" size={20} />
          <span>Location Filters</span>
          {activeFiltersCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </h3>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={onRefreshData}
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={14}
          >
            Refresh
          </Button>
          
          <Button
            variant={emergencyMode ? "destructive" : "outline"}
            size="sm"
            onClick={onToggleEmergencyMode}
            iconName="AlertTriangle"
            iconPosition="left"
            iconSize={14}
          >
            {emergencyMode ? 'Exit Emergency' : 'Emergency Mode'}
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {/* Search */}
        <Input
          type="search"
          placeholder="Search students..."
          value={filters?.searchQuery}
          onChange={(e) => handleFilterChange('searchQuery', e?.target?.value)}
          className="w-full"
        />

        {/* Class Filter */}
        <Select
          placeholder="Filter by class"
          options={classOptions}
          value={filters?.classFilter}
          onChange={(value) => handleFilterChange('classFilter', value)}
        />

        {/* Status Filter */}
        <Select
          placeholder="Filter by status"
          options={statusOptions}
          value={filters?.statusFilter}
          onChange={(value) => handleFilterChange('statusFilter', value)}
        />

        {/* Building Filter */}
        <Select
          placeholder="Filter by building"
          options={buildingOptions}
          value={filters?.buildingFilter}
          onChange={(value) => handleFilterChange('buildingFilter', value)}
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Emergency Only Toggle */}
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={filters?.emergencyOnly}
              onChange={(e) => handleFilterChange('emergencyOnly', e?.target?.checked)}
              className="w-4 h-4 text-error bg-background border-border rounded focus:ring-error focus:ring-2"
            />
            <span className="text-sm text-card-foreground">Emergency alerts only</span>
          </label>

          {/* Time Range */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">Time range:</span>
            <select
              value={filters?.timeRange}
              onChange={(e) => handleFilterChange('timeRange', e?.target?.value)}
              className="text-sm bg-background border border-border rounded px-2 py-1 text-foreground"
            >
              <option value="15m">Last 15 minutes</option>
              <option value="1h">Last hour</option>
              <option value="4h">Last 4 hours</option>
              <option value="24h">Last 24 hours</option>
            </select>
          </div>
        </div>

        {/* Clear Filters */}
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            iconName="X"
            iconPosition="left"
            iconSize={14}
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Quick Filter Buttons */}
      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-border">
        <Button
          variant={filters?.statusFilter === 'present' ? 'default' : 'outline'}
          size="xs"
          onClick={() => handleFilterChange('statusFilter', filters?.statusFilter === 'present' ? '' : 'present')}
          iconName="CheckCircle"
          iconPosition="left"
          iconSize={12}
        >
          Present Only
        </Button>
        
        <Button
          variant={filters?.statusFilter === 'late' ? 'default' : 'outline'}
          size="xs"
          onClick={() => handleFilterChange('statusFilter', filters?.statusFilter === 'late' ? '' : 'late')}
          iconName="Clock"
          iconPosition="left"
          iconSize={12}
        >
          Late Only
        </Button>
        
        <Button
          variant={filters?.emergencyOnly ? 'destructive' : 'outline'}
          size="xs"
          onClick={() => handleFilterChange('emergencyOnly', !filters?.emergencyOnly)}
          iconName="AlertTriangle"
          iconPosition="left"
          iconSize={12}
        >
          Emergency Only
        </Button>
        
        <Button
          variant={filters?.buildingFilter === 'main' ? 'default' : 'outline'}
          size="xs"
          onClick={() => handleFilterChange('buildingFilter', filters?.buildingFilter === 'main' ? '' : 'main')}
          iconName="Building"
          iconPosition="left"
          iconSize={12}
        >
          Main Building
        </Button>
      </div>
    </div>
  );
};

export default LocationFilters;