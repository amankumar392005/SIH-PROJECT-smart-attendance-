import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EmergencyCoordination = ({ 
  emergencyMode, 
  onToggleEmergencyMode, 
  onBroadcastAlert,
  students 
}) => {
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('general');
  const [targetArea, setTargetArea] = useState('all');
  const [evacuationRoute, setEvacuationRoute] = useState('');
  const [activeEmergencies, setActiveEmergencies] = useState([
    {
      id: 'emg-001',
      type: 'Fire Drill',
      location: 'Science Building',
      startTime: new Date(Date.now() - 900000),
      status: 'active',
      affectedStudents: 45,
      evacuatedStudents: 32
    },
    {
      id: 'emg-002',
      type: 'Medical Emergency',
      location: 'Sports Complex',
      startTime: new Date(Date.now() - 1800000),
      status: 'resolved',
      affectedStudents: 8,
      evacuatedStudents: 8
    }
  ]);

  const alertTypeOptions = [
    { value: 'general', label: 'General Alert' },
    { value: 'fire', label: 'Fire Emergency' },
    { value: 'medical', label: 'Medical Emergency' },
    { value: 'security', label: 'Security Alert' },
    { value: 'weather', label: 'Weather Warning' },
    { value: 'evacuation', label: 'Evacuation Order' }
  ];

  const targetAreaOptions = [
    { value: 'all', label: 'Campus-wide' },
    { value: 'main', label: 'Main Building' },
    { value: 'science', label: 'Science Block' },
    { value: 'library', label: 'Library' },
    { value: 'cafeteria', label: 'Cafeteria' },
    { value: 'sports', label: 'Sports Complex' }
  ];

  const evacuationRoutes = [
    { value: '', label: 'Select evacuation route' },
    { value: 'route-a', label: 'Route A - Main Exit' },
    { value: 'route-b', label: 'Route B - Emergency Exit' },
    { value: 'route-c', label: 'Route C - Side Exits' },
    { value: 'route-d', label: 'Route D - Assembly Point' }
  ];

  const handleSendAlert = () => {
    if (!alertMessage?.trim()) return;

    const alert = {
      id: `alert-${Date.now()}`,
      type: alertType,
      message: alertMessage,
      targetArea,
      evacuationRoute,
      timestamp: new Date(),
      sentBy: 'Admin'
    };

    onBroadcastAlert(alert);
    setAlertMessage('');
    
    // Add to active emergencies if it's an emergency type
    if (['fire', 'medical', 'security', 'evacuation']?.includes(alertType)) {
      const newEmergency = {
        id: `emg-${Date.now()}`,
        type: alertType?.charAt(0)?.toUpperCase() + alertType?.slice(1) + ' Alert',
        location: targetArea === 'all' ? 'Campus-wide' : targetAreaOptions?.find(opt => opt?.value === targetArea)?.label,
        startTime: new Date(),
        status: 'active',
        affectedStudents: students?.length,
        evacuatedStudents: 0
      };
      setActiveEmergencies(prev => [newEmergency, ...prev]);
    }
  };

  const handleResolveEmergency = (emergencyId) => {
    setActiveEmergencies(prev => 
      prev?.map(emergency => 
        emergency?.id === emergencyId 
          ? { ...emergency, status: 'resolved' }
          : emergency
      )
    );
  };

  const getEmergencyStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-error';
      case 'resolved': return 'text-success';
      default: return 'text-muted-foreground';
    }
  };

  const getAlertTypeIcon = (type) => {
    switch (type) {
      case 'fire': return 'Flame';
      case 'medical': return 'Heart';
      case 'security': return 'Shield';
      case 'weather': return 'Cloud';
      case 'evacuation': return 'Navigation';
      default: return 'AlertTriangle';
    }
  };

  const formatDuration = (startTime) => {
    const now = new Date();
    const diff = now - startTime;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (hours > 0) return `${hours}h ${minutes % 60}m`;
    return `${minutes}m`;
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden elevation-1">
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-card-foreground flex items-center space-x-2">
            <Icon name="Shield" size={20} />
            <span>Emergency Coordination</span>
            {emergencyMode && (
              <span className="bg-error text-error-foreground text-xs px-2 py-1 rounded-full animate-pulse">
                ACTIVE
              </span>
            )}
          </h3>

          <Button
            variant={emergencyMode ? "destructive" : "outline"}
            onClick={onToggleEmergencyMode}
            iconName={emergencyMode ? "ShieldOff" : "Shield"}
            iconPosition="left"
            iconSize={16}
          >
            {emergencyMode ? 'Deactivate Emergency' : 'Activate Emergency'}
          </Button>
        </div>

        {/* Alert Broadcasting */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Alert Type"
              options={alertTypeOptions}
              value={alertType}
              onChange={setAlertType}
            />

            <Select
              label="Target Area"
              options={targetAreaOptions}
              value={targetArea}
              onChange={setTargetArea}
            />
          </div>

          {['fire', 'evacuation']?.includes(alertType) && (
            <Select
              label="Evacuation Route"
              options={evacuationRoutes}
              value={evacuationRoute}
              onChange={setEvacuationRoute}
            />
          )}

          <div className="space-y-2">
            <Input
              label="Alert Message"
              type="text"
              placeholder="Enter emergency alert message..."
              value={alertMessage}
              onChange={(e) => setAlertMessage(e?.target?.value)}
              required
            />
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {alertMessage?.length}/200 characters
              </span>
              
              <Button
                variant="destructive"
                onClick={handleSendAlert}
                disabled={!alertMessage?.trim()}
                iconName="Megaphone"
                iconPosition="left"
                iconSize={14}
              >
                Broadcast Alert
              </Button>
            </div>
          </div>
        </div>
      </div>
      {/* Active Emergencies */}
      <div className="p-4">
        <h4 className="font-medium text-card-foreground mb-3 flex items-center space-x-2">
          <Icon name="Activity" size={16} />
          <span>Active Emergencies</span>
          <span className="bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
            {activeEmergencies?.filter(e => e?.status === 'active')?.length}
          </span>
        </h4>

        <div className="space-y-3">
          {activeEmergencies?.map((emergency) => (
            <div
              key={emergency?.id}
              className={`p-4 rounded-lg border ${
                emergency?.status === 'active' ?'bg-error/5 border-error/20' :'bg-success/5 border-success/20'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getAlertTypeIcon(emergency?.type?.toLowerCase())} 
                    size={16} 
                    className={getEmergencyStatusColor(emergency?.status)}
                  />
                  <h5 className="font-medium text-sm text-card-foreground">
                    {emergency?.type}
                  </h5>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    emergency?.status === 'active' ?'bg-error/10 text-error' :'bg-success/10 text-success'
                  }`}>
                    {emergency?.status}
                  </span>
                </div>

                {emergency?.status === 'active' && (
                  <Button
                    variant="outline"
                    size="xs"
                    onClick={() => handleResolveEmergency(emergency?.id)}
                    iconName="Check"
                    iconPosition="left"
                    iconSize={12}
                  >
                    Resolve
                  </Button>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-muted-foreground">Location:</span>
                  <div className="font-medium text-card-foreground">{emergency?.location}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Duration:</span>
                  <div className="font-medium text-card-foreground">
                    {formatDuration(emergency?.startTime)}
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Affected:</span>
                  <div className="font-medium text-card-foreground">
                    {emergency?.affectedStudents} students
                  </div>
                </div>
                <div>
                  <span className="text-muted-foreground">Evacuated:</span>
                  <div className="font-medium text-card-foreground">
                    {emergency?.evacuatedStudents}/{emergency?.affectedStudents}
                  </div>
                </div>
              </div>

              {emergency?.status === 'active' && (
                <div className="mt-3 w-full bg-background rounded-full h-2 overflow-hidden">
                  <div 
                    className="h-full bg-success transition-all duration-300"
                    style={{ 
                      width: `${(emergency?.evacuatedStudents / emergency?.affectedStudents) * 100}%` 
                    }}
                  ></div>
                </div>
              )}
            </div>
          ))}

          {activeEmergencies?.length === 0 && (
            <div className="text-center py-8">
              <Icon name="Shield" size={48} className="text-muted-foreground mx-auto mb-4" />
              <h4 className="text-lg font-medium text-card-foreground mb-2">No Active Emergencies</h4>
              <p className="text-sm text-muted-foreground">
                Campus is secure. Emergency coordination tools are ready for use.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmergencyCoordination;