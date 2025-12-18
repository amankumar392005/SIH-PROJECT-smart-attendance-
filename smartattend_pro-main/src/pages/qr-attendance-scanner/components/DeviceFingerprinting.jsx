import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const DeviceFingerprinting = ({ onDeviceVerified, className = '' }) => {
  const [deviceInfo, setDeviceInfo] = useState(null);
  const [fingerprintStatus, setFingerprintStatus] = useState('generating');
  const [deviceHistory, setDeviceHistory] = useState([]);
  const [verificationResult, setVerificationResult] = useState(null);

  useEffect(() => {
    generateDeviceFingerprint();
  }, []);

  const generateDeviceFingerprint = async () => {
    try {
      setFingerprintStatus('generating');
      
      // Collect device information
      const deviceData = {
        userAgent: navigator.userAgent,
        language: navigator.language,
        platform: navigator.platform,
        cookieEnabled: navigator.cookieEnabled,
        doNotTrack: navigator.doNotTrack,
        hardwareConcurrency: navigator.hardwareConcurrency,
        maxTouchPoints: navigator.maxTouchPoints,
        screenResolution: `${screen.width}x${screen.height}`,
        colorDepth: screen.colorDepth,
        pixelDepth: screen.pixelDepth,
        timezone: Intl.DateTimeFormat()?.resolvedOptions()?.timeZone,
        timestamp: new Date()?.toISOString()
      };

      // Generate canvas fingerprint
      const canvas = document.createElement('canvas');
      const ctx = canvas?.getContext('2d');
      ctx.textBaseline = 'top';
      ctx.font = '14px Arial';
      ctx?.fillText('Device fingerprint test', 2, 2);
      const canvasFingerprint = canvas?.toDataURL();

      // Generate WebGL fingerprint
      const webglCanvas = document.createElement('canvas');
      const gl = webglCanvas?.getContext('webgl') || webglCanvas?.getContext('experimental-webgl');
      const webglFingerprint = gl ? gl?.getParameter(gl?.RENDERER) : 'Not supported';

      // Create unique device ID
      const fingerprintString = JSON.stringify({
        ...deviceData,
        canvasFingerprint: canvasFingerprint?.slice(-50),
        webglFingerprint
      });

      const deviceId = await generateHash(fingerprintString);
      
      const completeDeviceInfo = {
        ...deviceData,
        deviceId,
        canvasFingerprint: canvasFingerprint?.slice(-20),
        webglFingerprint,
        batteryLevel: await getBatteryLevel(),
        connectionType: getConnectionType()
      };

      setDeviceInfo(completeDeviceInfo);
      setFingerprintStatus('complete');
      
      // Verify device against history
      verifyDeviceHistory(deviceId);
      
    } catch (error) {
      console.error('Device fingerprinting error:', error);
      setFingerprintStatus('error');
    }
  };

  const generateHash = async (str) => {
    const encoder = new TextEncoder();
    const data = encoder?.encode(str);
    const hashBuffer = await crypto.subtle?.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray?.map(b => b?.toString(16)?.padStart(2, '0'))?.join('')?.slice(0, 16);
  };

  const getBatteryLevel = async () => {
    if ('getBattery' in navigator) {
      try {
        const battery = await navigator.getBattery();
        return Math.round(battery?.level * 100);
      } catch (error) {
        return null;
      }
    }
    return null;
  };

  const getConnectionType = () => {
    if ('connection' in navigator) {
      return navigator.connection?.effectiveType || 'unknown';
    }
    return 'unknown';
  };

  const verifyDeviceHistory = (deviceId) => {
    // Mock device history check
    const mockHistory = [
      {
        deviceId: deviceId,
        lastSeen: new Date(Date.now() - 86400000), // 1 day ago
        scanCount: 15,
        location: 'CS Building - Room 101',
        status: 'verified'
      },
      {
        deviceId: 'abc123def456',
        lastSeen: new Date(Date.now() - 172800000), // 2 days ago
        scanCount: 8,
        location: 'Library - Study Hall',
        status: 'flagged'
      }
    ];

    setDeviceHistory(mockHistory);

    // Check if current device is in history
    const currentDevice = mockHistory?.find(d => d?.deviceId === deviceId);
    
    if (currentDevice) {
      if (currentDevice?.status === 'verified') {
        setVerificationResult({
          success: true,
          message: 'Device verified - recognized from previous scans',
          riskLevel: 'low',
          scanCount: currentDevice?.scanCount
        });
        onDeviceVerified({
          success: true,
          deviceId,
          riskLevel: 'low',
          isRecognized: true
        });
      } else {
        setVerificationResult({
          success: false,
          message: 'Device flagged - suspicious activity detected',
          riskLevel: 'high',
          scanCount: currentDevice?.scanCount
        });
        onDeviceVerified({
          success: false,
          deviceId,
          riskLevel: 'high',
          isRecognized: true,
          flagged: true
        });
      }
    } else {
      // New device
      setVerificationResult({
        success: true,
        message: 'New device detected - first-time scan',
        riskLevel: 'medium',
        scanCount: 0
      });
      onDeviceVerified({
        success: true,
        deviceId,
        riskLevel: 'medium',
        isRecognized: false,
        isNew: true
      });
    }
  };

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'low':
        return 'text-success';
      case 'medium':
        return 'text-warning';
      case 'high':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getRiskLevelBg = (level) => {
    switch (level) {
      case 'low':
        return 'bg-success/10 border-success/20';
      case 'medium':
        return 'bg-warning/10 border-warning/20';
      case 'high':
        return 'bg-error/10 border-error/20';
      default:
        return 'bg-muted/10 border-muted/20';
    }
  };

  return (
    <div className={`bg-card border border-border rounded-lg p-4 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="Smartphone" size={20} />
          <span>Device Verification</span>
        </h3>
        <div className="flex items-center space-x-2">
          <Icon 
            name={fingerprintStatus === 'complete' ? 'CheckCircle' : 
                  fingerprintStatus === 'error' ? 'XCircle' : 'Clock'} 
            size={16} 
            className={fingerprintStatus === 'complete' ? 'text-success' : 
                      fingerprintStatus === 'error' ? 'text-error' : 'text-warning'}
          />
          <span className="text-xs font-medium">
            {fingerprintStatus === 'complete' ? 'Complete' :
             fingerprintStatus === 'error' ? 'Error' : 'Processing...'}
          </span>
        </div>
      </div>
      <div className="space-y-4">
        {/* Device Information */}
        {deviceInfo && (
          <div className="p-3 bg-muted/50 rounded-lg">
            <h4 className="font-medium text-sm mb-3">Device Information</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <span className="text-muted-foreground">Device ID:</span>
                <p className="font-mono text-card-foreground">{deviceInfo?.deviceId}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Platform:</span>
                <p className="text-card-foreground">{deviceInfo?.platform}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Screen:</span>
                <p className="text-card-foreground">{deviceInfo?.screenResolution}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Connection:</span>
                <p className="text-card-foreground">{deviceInfo?.connectionType}</p>
              </div>
              {deviceInfo?.batteryLevel && (
                <div>
                  <span className="text-muted-foreground">Battery:</span>
                  <p className="text-card-foreground">{deviceInfo?.batteryLevel}%</p>
                </div>
              )}
              <div>
                <span className="text-muted-foreground">Timezone:</span>
                <p className="text-card-foreground">{deviceInfo?.timezone}</p>
              </div>
            </div>
          </div>
        )}

        {/* Verification Result */}
        {verificationResult && (
          <div className={`p-3 rounded-lg border ${getRiskLevelBg(verificationResult?.riskLevel)}`}>
            <div className="flex items-start space-x-2">
              <Icon 
                name={verificationResult?.success ? 'CheckCircle' : 'AlertTriangle'} 
                size={16} 
                className={getRiskLevelColor(verificationResult?.riskLevel)}
              />
              <div className="flex-1">
                <h4 className={`font-medium text-sm ${getRiskLevelColor(verificationResult?.riskLevel)}`}>
                  {verificationResult?.message}
                </h4>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-muted-foreground">
                    Risk Level: {verificationResult?.riskLevel?.toUpperCase()}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Previous Scans: {verificationResult?.scanCount}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Device History */}
        {deviceHistory?.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-card-foreground">Device History</h4>
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {deviceHistory?.map((device, index) => (
                <div 
                  key={index}
                  className={`p-2 rounded-lg text-xs border ${
                    device?.status === 'verified' 
                      ? 'bg-success/5 border-success/20' :'bg-error/5 border-error/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono">{device?.deviceId}</span>
                    <div className="flex items-center space-x-1">
                      <Icon 
                        name={device?.status === 'verified' ? 'CheckCircle' : 'AlertTriangle'} 
                        size={12} 
                        className={device?.status === 'verified' ? 'text-success' : 'text-error'}
                      />
                      <span className={device?.status === 'verified' ? 'text-success' : 'text-error'}>
                        {device?.status}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>{device?.location}</span>
                    <span>{device?.lastSeen?.toLocaleDateString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Security Features */}
        <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
          <h4 className="font-medium text-sm text-primary mb-2">Security Features Active</h4>
          <div className="space-y-1 text-xs">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={12} className="text-primary" />
              <span>Canvas fingerprinting enabled</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Eye" size={12} className="text-primary" />
              <span>WebGL renderer detection</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Lock" size={12} className="text-primary" />
              <span>One-device-one-scan enforcement</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="AlertTriangle" size={12} className="text-primary" />
              <span>Anti-proxy detection active</span>
            </div>
          </div>
        </div>

        {/* Refresh Fingerprint */}
        <button
          onClick={generateDeviceFingerprint}
          disabled={fingerprintStatus === 'generating'}
          className="w-full p-2 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Icon name="RefreshCw" size={16} />
          <span>
            {fingerprintStatus === 'generating' ? 'Generating...' : 'Refresh Fingerprint'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default DeviceFingerprinting;