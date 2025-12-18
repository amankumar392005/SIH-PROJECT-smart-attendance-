import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const LocationStatusIndicator = ({ className = '', showDetails = true }) => {
  const [locationStatus, setLocationStatus] = useState({
    gpsAccuracy: null,
    proximityStatus: 'checking',
    geofenceStatus: 'unknown',
    lastUpdate: null,
    campusZone: null,
    signalStrength: 0
  });

  const [isLocationEnabled, setIsLocationEnabled] = useState(false);

  useEffect(() => {
    checkLocationPermission();
    
    const interval = setInterval(() => {
      if (isLocationEnabled) {
        updateLocationStatus();
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [isLocationEnabled]);

  const checkLocationPermission = () => {
    if (navigator.geolocation) {
      navigator.permissions?.query({ name: 'geolocation' })?.then((result) => {
        setIsLocationEnabled(result?.state === 'granted');
        if (result?.state === 'granted') {
          updateLocationStatus();
        }
      });
    }
  };

  const updateLocationStatus = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          const accuracy = position?.coords?.accuracy;
          const mockCampusCenter = { lat: 40.7128, lng: -74.0060 }; // Mock campus coordinates
          const userLocation = { 
            lat: position?.coords?.latitude, 
            lng: position?.coords?.longitude 
          };
          
          // Calculate distance (simplified)
          const distance = calculateDistance(userLocation, mockCampusCenter);
          
          setLocationStatus({
            gpsAccuracy: accuracy,
            proximityStatus: distance < 500 ? 'within-range' : 'out-of-range',
            geofenceStatus: distance < 1000 ? 'inside' : 'outside',
            lastUpdate: new Date(),
            campusZone: getCampusZone(distance),
            signalStrength: Math.min(100, Math.max(0, 100 - (accuracy / 10)))
          });
        },
        (error) => {
          setLocationStatus(prev => ({
            ...prev,
            proximityStatus: 'error',
            geofenceStatus: 'error',
            lastUpdate: new Date()
          }));
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
      );
    }
  };

  const calculateDistance = (pos1, pos2) => {
    // Simplified distance calculation (in meters)
    const R = 6371e3; // Earth's radius in meters
    const φ1 = pos1?.lat * Math.PI/180;
    const φ2 = pos2?.lat * Math.PI/180;
    const Δφ = (pos2?.lat-pos1?.lat) * Math.PI/180;
    const Δλ = (pos2?.lng-pos1?.lng) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  const getCampusZone = (distance) => {
    if (distance < 100) return 'Building Interior';
    if (distance < 300) return 'Campus Grounds';
    if (distance < 500) return 'Campus Perimeter';
    if (distance < 1000) return 'Campus Area';
    return 'Off Campus';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'within-range': case'inside':
        return 'text-success';
      case 'out-of-range': case'outside':
        return 'text-warning';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'within-range': case'inside':
        return 'CheckCircle';
      case 'out-of-range': case'outside':
        return 'AlertCircle';
      case 'error':
        return 'XCircle';
      default:
        return 'Clock';
    }
  };

  const getAccuracyLevel = (accuracy) => {
    if (!accuracy) return 'Unknown';
    if (accuracy < 5) return 'Excellent';
    if (accuracy < 10) return 'Good';
    if (accuracy < 20) return 'Fair';
    return 'Poor';
  };

  const requestLocationPermission = () => {
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        () => {
          setIsLocationEnabled(true);
          updateLocationStatus();
        },
        (error) => {
          console.error('Location permission denied:', error);
        }
      );
    }
  };

  if (!isLocationEnabled) {
    return (
      <div className={`bg-warning/10 border border-warning/20 rounded-lg p-4 ${className}`}>
        <div className="flex items-center space-x-3">
          <Icon name="MapPin" size={20} className="text-warning" />
          <div className="flex-1">
            <h4 className="font-medium text-sm text-warning-foreground">
              Location Access Required
            </h4>
            <p className="text-xs text-warning-foreground/80 mt-1">
              Enable location services for attendance verification
            </p>
          </div>
          <button
            onClick={requestLocationPermission}
            className="px-3 py-1 bg-warning text-warning-foreground rounded text-xs font-medium hover:bg-warning/90 transition-colors"
          >
            Enable
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="font-medium text-sm text-card-foreground flex items-center space-x-2">
          <Icon name="MapPin" size={16} />
          <span>Location Status</span>
        </h4>
        <div className="flex items-center space-x-1">
          <div className={`w-2 h-2 rounded-full ${
            locationStatus?.proximityStatus === 'within-range' ? 'bg-success' : 
            locationStatus?.proximityStatus === 'out-of-range' ? 'bg-warning' : 'bg-error'
          }`}></div>
          <span className="text-xs text-muted-foreground">
            {locationStatus?.lastUpdate ? 
              `Updated ${locationStatus?.lastUpdate?.toLocaleTimeString()}` : 
              'Checking...'
            }
          </span>
        </div>
      </div>
      <div className="space-y-3">
        {/* Proximity Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(locationStatus?.proximityStatus)} 
              size={16} 
              className={getStatusColor(locationStatus?.proximityStatus)}
            />
            <span className="text-sm text-card-foreground">Proximity</span>
          </div>
          <span className={`text-sm font-medium ${getStatusColor(locationStatus?.proximityStatus)}`}>
            {locationStatus?.proximityStatus === 'within-range' ? 'In Range' :
             locationStatus?.proximityStatus === 'out-of-range' ? 'Out of Range' :
             locationStatus?.proximityStatus === 'checking' ? 'Checking...' : 'Error'}
          </span>
        </div>

        {/* Geofence Status */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon 
              name={getStatusIcon(locationStatus?.geofenceStatus)} 
              size={16} 
              className={getStatusColor(locationStatus?.geofenceStatus)}
            />
            <span className="text-sm text-card-foreground">Campus Zone</span>
          </div>
          <span className={`text-sm font-medium ${getStatusColor(locationStatus?.geofenceStatus)}`}>
            {locationStatus?.campusZone || 'Unknown'}
          </span>
        </div>

        {showDetails && (
          <>
            {/* GPS Accuracy */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Target" size={16} className="text-muted-foreground" />
                <span className="text-sm text-card-foreground">GPS Accuracy</span>
              </div>
              <span className="text-sm text-muted-foreground">
                {locationStatus?.gpsAccuracy ? 
                  `${getAccuracyLevel(locationStatus?.gpsAccuracy)} (±${Math.round(locationStatus?.gpsAccuracy)}m)` : 
                  'Calculating...'
                }
              </span>
            </div>

            {/* Signal Strength */}
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Icon name="Wifi" size={16} className="text-muted-foreground" />
                <span className="text-sm text-card-foreground">Signal</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-12 h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${
                      locationStatus?.signalStrength > 70 ? 'bg-success' :
                      locationStatus?.signalStrength > 40 ? 'bg-warning' : 'bg-error'
                    }`}
                    style={{ width: `${locationStatus?.signalStrength}%` }}
                  ></div>
                </div>
                <span className="text-xs text-muted-foreground">
                  {Math.round(locationStatus?.signalStrength)}%
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default LocationStatusIndicator;