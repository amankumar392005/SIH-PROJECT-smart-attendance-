import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const GeofencingValidator = ({ onLocationVerified, className = '' }) => {
  const [locationStatus, setLocationStatus] = useState('checking');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [geofenceStatus, setGeofenceStatus] = useState('unknown');
  const [accuracy, setAccuracy] = useState(null);
  const [campusZones, setCampusZones] = useState([]);

  useEffect(() => {
    initializeGeofencing();
  }, []);

  const initializeGeofencing = () => {
    if (!navigator.geolocation) {
      setLocationStatus('unsupported');
      return;
    }

    setLocationStatus('requesting');
    
    navigator.geolocation?.getCurrentPosition(
      (position) => {
        const location = {
          latitude: position?.coords?.latitude,
          longitude: position?.coords?.longitude,
          accuracy: position?.coords?.accuracy,
          timestamp: new Date(position.timestamp)
        };
        
        setCurrentLocation(location);
        setAccuracy(position?.coords?.accuracy);
        setLocationStatus('active');
        
        validateGeofence(location);
        loadCampusZones(location);
      },
      (error) => {
        console.error('Geolocation error:', error);
        setLocationStatus('error');
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000
      }
    );
  };

  const validateGeofence = (location) => {
    // Mock campus boundaries (in real app, this would be server-side validation)
    const campusBoundaries = {
      center: { lat: 40.7128, lng: -74.0060 },
      radius: 1000 // meters
    };

    const distance = calculateDistance(
      location?.latitude,
      location?.longitude,
      campusBoundaries?.center?.lat,
      campusBoundaries?.center?.lng
    );

    if (distance <= campusBoundaries?.radius) {
      setGeofenceStatus('inside');
      onLocationVerified({
        success: true,
        location: location,
        distance: distance,
        zone: getZoneName(distance)
      });
    } else {
      setGeofenceStatus('outside');
      onLocationVerified({
        success: false,
        location: location,
        distance: distance,
        zone: 'Off Campus'
      });
    }
  };

  const loadCampusZones = (userLocation) => {
    // Mock campus zones with distances
    const zones = [
      {
        id: 'main_building',
        name: 'Main Academic Building',
        center: { lat: 40.7130, lng: -74.0058 },
        radius: 100,
        type: 'academic'
      },
      {
        id: 'cs_building',
        name: 'Computer Science Building',
        center: { lat: 40.7125, lng: -74.0062 },
        radius: 80,
        type: 'academic'
      },
      {
        id: 'library',
        name: 'Central Library',
        center: { lat: 40.7132, lng: -74.0055 },
        radius: 120,
        type: 'facility'
      },
      {
        id: 'cafeteria',
        name: 'Student Cafeteria',
        center: { lat: 40.7120, lng: -74.0065 },
        radius: 60,
        type: 'facility'
      }
    ];

    const zonesWithDistance = zones?.map(zone => ({
      ...zone,
      distance: calculateDistance(
        userLocation?.latitude,
        userLocation?.longitude,
        zone?.center?.lat,
        zone?.center?.lng
      ),
      isInside: calculateDistance(
        userLocation?.latitude,
        userLocation?.longitude,
        zone?.center?.lat,
        zone?.center?.lng
      ) <= zone?.radius
    }))?.sort((a, b) => a?.distance - b?.distance);

    setCampusZones(zonesWithDistance);
  };

  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371e3; // Earth's radius in meters
    const φ1 = lat1 * Math.PI/180;
    const φ2 = lat2 * Math.PI/180;
    const Δφ = (lat2-lat1) * Math.PI/180;
    const Δλ = (lon2-lon1) * Math.PI/180;

    const a = Math.sin(Δφ/2) * Math.sin(Δφ/2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ/2) * Math.sin(Δλ/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));

    return R * c;
  };

  const getZoneName = (distance) => {
    if (distance < 50) return 'Building Interior';
    if (distance < 200) return 'Campus Core';
    if (distance < 500) return 'Campus Grounds';
    if (distance < 1000) return 'Campus Perimeter';
    return 'Off Campus';
  };

  const getAccuracyLevel = (acc) => {
    if (!acc) return { level: 'Unknown', color: 'text-muted-foreground' };
    if (acc < 5) return { level: 'Excellent', color: 'text-success' };
    if (acc < 10) return { level: 'Good', color: 'text-success' };
    if (acc < 20) return { level: 'Fair', color: 'text-warning' };
    return { level: 'Poor', color: 'text-error' };
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active':
        return 'MapPin';
      case 'checking': case'requesting':
        return 'Clock';
      case 'error':
        return 'AlertCircle';
      case 'unsupported':
        return 'XCircle';
      default:
        return 'HelpCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-success';
      case 'checking': case'requesting':
        return 'text-warning';
      case 'error': case'unsupported':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="MapPin" size={20} />
          <span>Location Validation</span>
        </h3>
        <div className="flex items-center space-x-2">
          <Icon 
            name={getStatusIcon(locationStatus)} 
            size={16} 
            className={getStatusColor(locationStatus)}
          />
          <span className={`text-xs font-medium ${getStatusColor(locationStatus)}`}>
            {locationStatus?.charAt(0)?.toUpperCase() + locationStatus?.slice(1)}
          </span>
        </div>
      </div>
      <div className="space-y-4">
        {/* Location Status */}
        <div className="p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-medium text-sm">GPS Location</h4>
            {accuracy && (
              <span className={`text-xs ${getAccuracyLevel(accuracy)?.color}`}>
                {getAccuracyLevel(accuracy)?.level} (±{Math.round(accuracy)}m)
              </span>
            )}
          </div>
          
          {currentLocation ? (
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Lat: {currentLocation?.latitude?.toFixed(6)}</p>
              <p>Lng: {currentLocation?.longitude?.toFixed(6)}</p>
              <p>Updated: {currentLocation?.timestamp?.toLocaleTimeString()}</p>
            </div>
          ) : (
            <p className="text-xs text-muted-foreground">
              {locationStatus === 'requesting' ? 'Getting location...' :
               locationStatus === 'error' ? 'Location access denied' :
               locationStatus === 'unsupported' ? 'GPS not supported' : 'Location unavailable'}
            </p>
          )}
        </div>

        {/* Geofence Status */}
        {geofenceStatus !== 'unknown' && (
          <div className={`p-3 rounded-lg border-l-4 ${
            geofenceStatus === 'inside' ?'bg-success/10 border-l-success' :'bg-error/10 border-l-error'
          }`}>
            <div className="flex items-center space-x-2 mb-2">
              <Icon 
                name={geofenceStatus === 'inside' ? 'CheckCircle' : 'XCircle'} 
                size={16} 
                className={geofenceStatus === 'inside' ? 'text-success' : 'text-error'}
              />
              <h4 className="font-medium text-sm">
                {geofenceStatus === 'inside' ? 'Inside Campus Boundary' : 'Outside Campus Boundary'}
              </h4>
            </div>
            <p className="text-xs text-muted-foreground">
              Current Zone: {currentLocation ? getZoneName(
                calculateDistance(
                  currentLocation?.latitude,
                  currentLocation?.longitude,
                  40.7128,
                  -74.0060
                )
              ) : 'Unknown'}
            </p>
          </div>
        )}

        {/* Campus Zones */}
        {campusZones?.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-card-foreground">Nearby Campus Areas</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {campusZones?.slice(0, 4)?.map((zone) => (
                <div 
                  key={zone?.id}
                  className={`p-2 rounded-lg text-xs ${
                    zone?.isInside 
                      ? 'bg-success/10 border border-success/20' :'bg-muted/50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-medium">{zone?.name}</span>
                      <span className={`ml-2 px-1 py-0.5 rounded text-xs ${
                        zone?.type === 'academic' ? 'bg-primary/20 text-primary' : 'bg-secondary/20 text-secondary'
                      }`}>
                        {zone?.type}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <span className="text-muted-foreground">
                        {zone?.distance?.toFixed(0)}m
                      </span>
                      {zone?.isInside && (
                        <Icon name="MapPin" size={12} className="text-success" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Map Integration */}
        <div className="bg-muted/30 rounded-lg p-3 text-center">
          <Icon name="Map" size={24} className="mx-auto mb-2 text-muted-foreground" />
          <p className="text-xs text-muted-foreground mb-2">Campus Location Map</p>
          {currentLocation && (
            <div className="w-full h-32 bg-muted rounded overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title="Campus Location"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${currentLocation?.latitude},${currentLocation?.longitude}&z=16&output=embed`}
                className="border-0"
              />
            </div>
          )}
        </div>

        {/* Refresh Location */}
        <button
          onClick={initializeGeofencing}
          className="w-full p-2 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          <Icon name="RefreshCw" size={16} />
          <span>Refresh Location</span>
        </button>
      </div>
    </div>
  );
};

export default GeofencingValidator;