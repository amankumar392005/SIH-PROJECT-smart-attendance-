import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QRScannerButton = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [lastScanResult, setLastScanResult] = useState(null);

  const handleQRScan = () => {
    setIsScanning(true);
    
    // Simulate scanning process
    setTimeout(() => {
      setIsScanning(false);
      setLastScanResult({
        success: true,
        message: 'Attendance marked successfully',
        timestamp: new Date(),
        location: 'Computer Science Building - Room 101'
      });
      
      // Navigate to QR scanner page
      window.location.href = '/qr-attendance-scanner';
    }, 2000);
  };

  return (
    <div className="bg-gradient-to-br from-primary to-secondary rounded-lg p-6 text-white">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold">Quick Attendance</h3>
          <p className="text-sm opacity-90">Scan QR code to mark attendance</p>
        </div>
        <div className="p-3 bg-white/20 rounded-lg">
          <Icon name="QrCode" size={24} color="white" />
        </div>
      </div>
      <Button
        variant="secondary"
        size="lg"
        onClick={handleQRScan}
        loading={isScanning}
        disabled={isScanning}
        iconName="Camera"
        iconPosition="left"
        className="w-full bg-white text-primary hover:bg-white/90"
      >
        {isScanning ? 'Scanning...' : 'Scan QR Code'}
      </Button>
      {/* Last Scan Result */}
      {lastScanResult && (
        <div className="mt-4 p-3 bg-white/10 rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon 
              name={lastScanResult?.success ? 'CheckCircle' : 'XCircle'} 
              size={16} 
              color="white"
              className="mt-0.5"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">{lastScanResult?.message}</p>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs opacity-75">{lastScanResult?.location}</span>
                <span className="text-xs opacity-75">
                  {lastScanResult?.timestamp?.toLocaleTimeString()}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Camera Permission Notice */}
      <div className="mt-3 text-xs opacity-75 text-center">
        Camera access required for QR scanning
      </div>
    </div>
  );
};

export default QRScannerButton;