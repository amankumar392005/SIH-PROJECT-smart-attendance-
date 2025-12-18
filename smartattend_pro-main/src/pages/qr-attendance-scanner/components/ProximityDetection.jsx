import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const ProximityDetection = ({ onProximityVerified, className = '' }) => {
  const [bluetoothStatus, setBluetoothStatus] = useState('checking');
  const [wifiStatus, setWifiStatus] = useState('checking');
  const [nearbyBeacons, setNearbyBeacons] = useState([]);
  const [signalStrength, setSignalStrength] = useState(0);

  useEffect(() => {
    initializeProximityDetection();
    
    const interval = setInterval(() => {
      updateProximityStatus();
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const initializeProximityDetection = async () => {
    // Initialize Bluetooth detection
    if ('bluetooth' in navigator) {
      try {
        setBluetoothStatus('scanning');
        // Simulate Bluetooth beacon detection
        setTimeout(() => {
          const mockBeacons = [
            {
              id: 'beacon_cs_101',
              name: 'CS Building - Room 101',
              rssi: -45,
              distance: 2.5,
              verified: true
            },
            {
              id: 'beacon_cs_102',
              name: 'CS Building - Room 102',
              rssi: -65,
              distance: 8.2,
              verified: false
            }
          ];
          
          setNearbyBeacons(mockBeacons);
          setBluetoothStatus('connected');
          setSignalStrength(85);
          
          // Check if we're close enough to the correct beacon
          const targetBeacon = mockBeacons?.find(b => b?.verified && b?.distance < 5);
          if (targetBeacon) {
            onProximityVerified({
              bluetooth: true,
              beacon: targetBeacon,
              signalStrength: 85
            });
          }
        }, 3000);
      } catch (error) {
        setBluetoothStatus('error');
      }
    } else {
      setBluetoothStatus('unsupported');
    }

    // Initialize Wi-Fi detection
    if ('connection' in navigator) {
      setWifiStatus('connected');
    } else {
      setWifiStatus('checking');
      // Simulate Wi-Fi network detection
      setTimeout(() => {
        setWifiStatus('connected');
      }, 2000);
    }
  };

  const updateProximityStatus = () => {
    // Simulate signal strength fluctuation
    setSignalStrength(prev => {
      const variation = (Math.random() - 0.5) * 10;
      return Math.max(0, Math.min(100, prev + variation));
    });

    // Update beacon distances
    setNearbyBeacons(prev => prev?.map(beacon => ({
      ...beacon,
      rssi: beacon?.rssi + (Math.random() - 0.5) * 5,
      distance: beacon?.distance + (Math.random() - 0.5) * 0.5
    })));
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return 'CheckCircle';
      case 'scanning': case'checking':
        return 'Clock';
      case 'error':
        return 'XCircle';
      case 'unsupported':
        return 'AlertTriangle';
      default:
        return 'HelpCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-success';
      case 'scanning': case'checking':
        return 'text-warning';
      case 'error': case'unsupported':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getSignalBars = (strength) => {
    const bars = Math.ceil(strength / 25);
    return Array.from({ length: 4 }, (_, i) => (
      <div
        key={i}
        className={`w-1 rounded-full ${
          i < bars ? 'bg-success' : 'bg-muted'
        }`}
        style={{ height: `${(i + 1) * 4 + 4}px` }}
      ></div>
    ));
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="Bluetooth" size={20} />
          <span>Proximity Detection</span>
        </h3>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            {getSignalBars(signalStrength)}
          </div>
          <span className="text-xs text-muted-foreground">{Math.round(signalStrength)}%</span>
        </div>
      </div>
      <div className="space-y-4">
        {/* Bluetooth Status */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon 
              name={getStatusIcon(bluetoothStatus)} 
              size={20} 
              className={getStatusColor(bluetoothStatus)}
            />
            <div>
              <h4 className="font-medium text-sm">Bluetooth Beacons</h4>
              <p className="text-xs text-muted-foreground">
                {bluetoothStatus === 'connected' ? `${nearbyBeacons?.length} beacons detected` :
                 bluetoothStatus === 'scanning' ? 'Scanning for beacons...' :
                 bluetoothStatus === 'error' ? 'Connection failed' :
                 bluetoothStatus === 'unsupported' ? 'Not supported' : 'Checking...'}
              </p>
            </div>
          </div>
          <div className={`px-2 py-1 rounded text-xs font-medium ${
            bluetoothStatus === 'connected' ? 'bg-success/20 text-success' :
            bluetoothStatus === 'scanning'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
          }`}>
            {bluetoothStatus?.charAt(0)?.toUpperCase() + bluetoothStatus?.slice(1)}
          </div>
        </div>

        {/* Wi-Fi Status */}
        <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center space-x-3">
            <Icon 
              name={getStatusIcon(wifiStatus)} 
              size={20} 
              className={getStatusColor(wifiStatus)}
            />
            <div>
              <h4 className="font-medium text-sm">Wi-Fi Network</h4>
              <p className="text-xs text-muted-foreground">
                {wifiStatus === 'connected' ? 'Campus-WiFi-Secure' :
                 wifiStatus === 'checking' ? 'Detecting network...' : 'Connection failed'}
              </p>
            </div>
          </div>
          <div className={`px-2 py-1 rounded text-xs font-medium ${
            wifiStatus === 'connected' ? 'bg-success/20 text-success' :
            wifiStatus === 'checking'? 'bg-warning/20 text-warning' : 'bg-error/20 text-error'
          }`}>
            {wifiStatus?.charAt(0)?.toUpperCase() + wifiStatus?.slice(1)}
          </div>
        </div>

        {/* Nearby Beacons */}
        {nearbyBeacons?.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-card-foreground">Nearby Classroom Beacons</h4>
            {nearbyBeacons?.map((beacon) => (
              <div 
                key={beacon?.id}
                className={`p-3 rounded-lg border-l-4 ${
                  beacon?.verified ? 'bg-success/10 border-l-success' : 'bg-muted/50 border-l-muted'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h5 className="font-medium text-sm">{beacon?.name}</h5>
                    <p className="text-xs text-muted-foreground">
                      Distance: {beacon?.distance?.toFixed(1)}m • RSSI: {beacon?.rssi?.toFixed(0)}dBm
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {beacon?.verified && (
                      <Icon name="CheckCircle" size={16} className="text-success" />
                    )}
                    <div className={`w-3 h-3 rounded-full ${
                      beacon?.distance < 5 ? 'bg-success' :
                      beacon?.distance < 10 ? 'bg-warning' : 'bg-error'
                    }`}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Proximity Verification Status */}
        {bluetoothStatus === 'connected' && nearbyBeacons?.some(b => b?.verified) && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-success">
                Proximity Verified - You are in the correct classroom
              </span>
            </div>
          </div>
        )}

        {bluetoothStatus === 'connected' && !nearbyBeacons?.some(b => b?.verified) && (
          <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-warning" />
              <span className="text-sm font-medium text-warning">
                No verified classroom beacons in range
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProximityDetection;