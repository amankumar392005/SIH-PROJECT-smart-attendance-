import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const SystemConfigurationPanel = () => {
  const [activeSection, setActiveSection] = useState('proximity');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);

  const [proximitySettings, setProximitySettings] = useState({
    scanRadius: 50,
    bluetoothEnabled: true,
    wifiEnabled: true,
    gpsAccuracyThreshold: 10,
    allowOfflineScanning: false
  });

  const [geofenceSettings, setGeofenceSettings] = useState({
    campusBoundary: {
      center: { lat: 40.7128, lng: -74.0060 },
      radius: 1000
    },
    buildingZones: [
      { name: 'Computer Science Building', coordinates: '40.7130,-74.0058', radius: 100 },
      { name: 'Mathematics Building', coordinates: '40.7125,-74.0062', radius: 80 },
      { name: 'Library', coordinates: '40.7135,-74.0055', radius: 120 }
    ],
    strictModeEnabled: true,
    alertOnBoundaryExit: true
  });

  const [emergencySettings, setEmergencySettings] = useState({
    broadcastChannels: ['sms', 'email', 'push', 'campus-speakers'],
    autoLocationTracking: true,
    emergencyContacts: [
      { name: 'Campus Security', number: '+1-555-0123' },
      { name: 'Local Police', number: '911' },
      { name: 'Medical Emergency', number: '+1-555-0456' }
    ],
    evacuationRoutes: true
  });

  const [securitySettings, setSecuritySettings] = useState({
    deviceFingerprintingEnabled: true,
    maxDevicesPerStudent: 2,
    proxyDetectionSensitivity: 'high',
    suspiciousActivityThreshold: 3,
    autoSuspendOnViolation: false,
    sessionTimeout: 30
  });

  const handleSaveSettings = () => {
    console.log('Saving system configuration:', {
      proximity: proximitySettings,
      geofence: geofenceSettings,
      emergency: emergencySettings,
      security: securitySettings
    });
    setHasUnsavedChanges(false);
  };

  const handleSettingChange = (section, key, value) => {
    setHasUnsavedChanges(true);
    
    switch (section) {
      case 'proximity':
        setProximitySettings(prev => ({ ...prev, [key]: value }));
        break;
      case 'geofence':
        setGeofenceSettings(prev => ({ ...prev, [key]: value }));
        break;
      case 'emergency':
        setEmergencySettings(prev => ({ ...prev, [key]: value }));
        break;
      case 'security':
        setSecuritySettings(prev => ({ ...prev, [key]: value }));
        break;
    }
  };

  const renderProximitySettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium text-card-foreground mb-4">Proximity Scanning Configuration</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Scan Radius (meters)"
            type="number"
            value={proximitySettings?.scanRadius}
            onChange={(e) => handleSettingChange('proximity', 'scanRadius', parseInt(e?.target?.value))}
            description="Maximum distance for QR code scanning"
          />
          <Input
            label="GPS Accuracy Threshold (meters)"
            type="number"
            value={proximitySettings?.gpsAccuracyThreshold}
            onChange={(e) => handleSettingChange('proximity', 'gpsAccuracyThreshold', parseInt(e?.target?.value))}
            description="Required GPS accuracy for location verification"
          />
        </div>
      </div>

      <div>
        <h5 className="font-medium text-card-foreground mb-3">Detection Methods</h5>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={proximitySettings?.bluetoothEnabled}
              onChange={(e) => handleSettingChange('proximity', 'bluetoothEnabled', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Bluetooth Detection</span>
              <p className="text-xs text-muted-foreground">Use Bluetooth beacons for proximity verification</p>
            </div>
          </label>
          
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={proximitySettings?.wifiEnabled}
              onChange={(e) => handleSettingChange('proximity', 'wifiEnabled', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Wi-Fi Network Detection</span>
              <p className="text-xs text-muted-foreground">Verify connection to campus Wi-Fi networks</p>
            </div>
          </label>
          
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={proximitySettings?.allowOfflineScanning}
              onChange={(e) => handleSettingChange('proximity', 'allowOfflineScanning', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Allow Offline Scanning</span>
              <p className="text-xs text-muted-foreground">Enable attendance marking without internet connection</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderGeofenceSettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium text-card-foreground mb-4">Campus Geofencing</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Campus Center Coordinates"
            value={`${geofenceSettings?.campusBoundary?.center?.lat}, ${geofenceSettings?.campusBoundary?.center?.lng}`}
            description="Latitude, Longitude of campus center"
            readOnly
          />
          <Input
            label="Campus Radius (meters)"
            type="number"
            value={geofenceSettings?.campusBoundary?.radius}
            onChange={(e) => handleSettingChange('geofence', 'campusBoundary', {
              ...geofenceSettings?.campusBoundary,
              radius: parseInt(e?.target?.value)
            })}
            description="Maximum distance from campus center"
          />
        </div>
      </div>

      <div>
        <h5 className="font-medium text-card-foreground mb-3">Building Zones</h5>
        <div className="space-y-3">
          {geofenceSettings?.buildingZones?.map((zone, index) => (
            <div key={index} className="p-4 border border-border rounded-lg">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <Input
                  label="Building Name"
                  value={zone?.name}
                  onChange={(e) => {
                    const newZones = [...geofenceSettings?.buildingZones];
                    newZones[index].name = e?.target?.value;
                    handleSettingChange('geofence', 'buildingZones', newZones);
                  }}
                />
                <Input
                  label="Coordinates"
                  value={zone?.coordinates}
                  onChange={(e) => {
                    const newZones = [...geofenceSettings?.buildingZones];
                    newZones[index].coordinates = e?.target?.value;
                    handleSettingChange('geofence', 'buildingZones', newZones);
                  }}
                />
                <Input
                  label="Radius (m)"
                  type="number"
                  value={zone?.radius}
                  onChange={(e) => {
                    const newZones = [...geofenceSettings?.buildingZones];
                    newZones[index].radius = parseInt(e?.target?.value);
                    handleSettingChange('geofence', 'buildingZones', newZones);
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h5 className="font-medium text-card-foreground mb-3">Geofence Options</h5>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={geofenceSettings?.strictModeEnabled}
              onChange={(e) => handleSettingChange('geofence', 'strictModeEnabled', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Strict Mode</span>
              <p className="text-xs text-muted-foreground">Require students to be within building zones</p>
            </div>
          </label>
          
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={geofenceSettings?.alertOnBoundaryExit}
              onChange={(e) => handleSettingChange('geofence', 'alertOnBoundaryExit', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Boundary Exit Alerts</span>
              <p className="text-xs text-muted-foreground">Notify when students leave campus boundaries</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );

  const renderEmergencySettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium text-card-foreground mb-4">Emergency Alert System</h4>
        <div>
          <h5 className="font-medium text-card-foreground mb-3">Broadcast Channels</h5>
          <div className="grid grid-cols-2 gap-3">
            {['sms', 'email', 'push', 'campus-speakers']?.map((channel) => (
              <label key={channel} className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={emergencySettings?.broadcastChannels?.includes(channel)}
                  onChange={(e) => {
                    const channels = e?.target?.checked
                      ? [...emergencySettings?.broadcastChannels, channel]
                      : emergencySettings?.broadcastChannels?.filter(c => c !== channel);
                    handleSettingChange('emergency', 'broadcastChannels', channels);
                  }}
                  className="rounded border-border"
                />
                <span className="text-sm text-card-foreground capitalize">{channel?.replace('-', ' ')}</span>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h5 className="font-medium text-card-foreground mb-3">Emergency Contacts</h5>
        <div className="space-y-3">
          {emergencySettings?.emergencyContacts?.map((contact, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 border border-border rounded-lg">
              <Input
                label="Contact Name"
                value={contact?.name}
                className="flex-1"
              />
              <Input
                label="Phone Number"
                value={contact?.number}
                className="flex-1"
              />
              <Button variant="ghost" size="sm" iconName="Trash2" />
            </div>
          ))}
          <Button variant="outline" size="sm" iconName="Plus">
            Add Contact
          </Button>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div>
        <h4 className="font-medium text-card-foreground mb-4">Security & Anti-Proxy Configuration</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Max Devices Per Student"
            type="number"
            value={securitySettings?.maxDevicesPerStudent}
            onChange={(e) => handleSettingChange('security', 'maxDevicesPerStudent', parseInt(e?.target?.value))}
            description="Maximum allowed devices for attendance"
          />
          <div>
            <label className="block text-sm font-medium text-card-foreground mb-2">
              Proxy Detection Sensitivity
            </label>
            <select
              value={securitySettings?.proxyDetectionSensitivity}
              onChange={(e) => handleSettingChange('security', 'proxyDetectionSensitivity', e?.target?.value)}
              className="w-full px-3 py-2 border border-border rounded-md bg-background"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="strict">Strict</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h5 className="font-medium text-card-foreground mb-3">Security Options</h5>
        <div className="space-y-3">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={securitySettings?.deviceFingerprintingEnabled}
              onChange={(e) => handleSettingChange('security', 'deviceFingerprintingEnabled', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Device Fingerprinting</span>
              <p className="text-xs text-muted-foreground">Track unique device characteristics</p>
            </div>
          </label>
          
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={securitySettings?.autoSuspendOnViolation}
              onChange={(e) => handleSettingChange('security', 'autoSuspendOnViolation', e?.target?.checked)}
              className="rounded border-border"
            />
            <div>
              <span className="text-sm font-medium text-card-foreground">Auto-Suspend on Violation</span>
              <p className="text-xs text-muted-foreground">Automatically suspend accounts with proxy violations</p>
            </div>
          </label>
        </div>
      </div>
    </div>
  );

  const sections = [
    { id: 'proximity', label: 'Proximity Settings', icon: 'Radar' },
    { id: 'geofence', label: 'Geofencing', icon: 'MapPin' },
    { id: 'emergency', label: 'Emergency System', icon: 'AlertTriangle' },
    { id: 'security', label: 'Security & Anti-Proxy', icon: 'Shield' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg">
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-card-foreground">System Configuration</h3>
          <div className="flex items-center space-x-2">
            {hasUnsavedChanges && (
              <span className="text-sm text-warning">Unsaved changes</span>
            )}
            <Button variant="outline" size="sm">
              Reset to Defaults
            </Button>
            <Button variant="default" size="sm" onClick={handleSaveSettings}>
              Save Changes
            </Button>
          </div>
        </div>

        {/* Section Tabs */}
        <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg overflow-x-auto">
          {sections?.map((section) => (
            <button
              key={section?.id}
              onClick={() => setActiveSection(section?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                activeSection === section?.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon name={section?.icon} size={16} />
              <span>{section?.label}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="p-6">
        {activeSection === 'proximity' && renderProximitySettings()}
        {activeSection === 'geofence' && renderGeofenceSettings()}
        {activeSection === 'emergency' && renderEmergencySettings()}
        {activeSection === 'security' && renderSecuritySettings()}
      </div>
    </div>
  );
};

export default SystemConfigurationPanel;