import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CameraViewfinder = ({ onQRDetected, isScanning, onToggleScanning }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [cameraStatus, setCameraStatus] = useState('initializing');
  const [detectedQR, setDetectedQR] = useState(null);
  const [scanningAnimation, setScanningAnimation] = useState(false);

  useEffect(() => {
    initializeCamera();
    return () => {
      stopCamera();
    };
  }, []);

  useEffect(() => {
    if (isScanning) {
      setScanningAnimation(true);
      startQRDetection();
    } else {
      setScanningAnimation(false);
    }
  }, [isScanning]);

  const initializeCamera = async () => {
    try {
      setCameraStatus('requesting');
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: {
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        setCameraStatus('active');
      }
    } catch (error) {
      console.error('Camera access error:', error);
      setCameraStatus('error');
    }
  };

  const stopCamera = () => {
    if (videoRef?.current && videoRef?.current?.srcObject) {
      const tracks = videoRef?.current?.srcObject?.getTracks();
      tracks?.forEach(track => track?.stop());
    }
  };

  const startQRDetection = () => {
    // Simulate QR code detection
    const detectionInterval = setInterval(() => {
      if (!isScanning) {
        clearInterval(detectionInterval);
        return;
      }

      // Mock QR detection after 3 seconds
      setTimeout(() => {
        if (isScanning) {
          const mockQRData = {
            classId: 'CS101-2024',
            roomNumber: 'A-204',
            timestamp: new Date()?.toISOString(),
            teacherId: 'prof_smith_001',
            sessionId: 'session_' + Date.now()
          };
          
          setDetectedQR(mockQRData);
          onQRDetected(mockQRData);
          clearInterval(detectionInterval);
        }
      }, 3000);
    }, 100);
  };

  const getCameraStatusMessage = () => {
    switch (cameraStatus) {
      case 'initializing':
        return 'Initializing camera...';
      case 'requesting':
        return 'Requesting camera permission...';
      case 'active':
        return 'Camera ready';
      case 'error':
        return 'Camera access denied or unavailable';
      default:
        return 'Unknown status';
    }
  };

  const getCameraStatusIcon = () => {
    switch (cameraStatus) {
      case 'initializing': case'requesting':
        return 'Clock';
      case 'active':
        return 'Camera';
      case 'error':
        return 'CameraOff';
      default:
        return 'AlertCircle';
    }
  };

  return (
    <div className="relative w-full h-96 bg-gray-900 rounded-lg overflow-hidden">
      {/* Camera Video */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover"
      />
      {/* QR Detection Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className={`relative w-64 h-64 border-2 rounded-lg transition-all duration-300 ${
          scanningAnimation ? 'border-primary animate-pulse' : 'border-white/50'
        }`}>
          {/* Corner indicators */}
          <div className="absolute -top-1 -left-1 w-6 h-6 border-l-4 border-t-4 border-primary rounded-tl-lg"></div>
          <div className="absolute -top-1 -right-1 w-6 h-6 border-r-4 border-t-4 border-primary rounded-tr-lg"></div>
          <div className="absolute -bottom-1 -left-1 w-6 h-6 border-l-4 border-b-4 border-primary rounded-bl-lg"></div>
          <div className="absolute -bottom-1 -right-1 w-6 h-6 border-r-4 border-b-4 border-primary rounded-br-lg"></div>
          
          {/* Scanning line animation */}
          {scanningAnimation && (
            <div className="absolute inset-0 overflow-hidden">
              <div className="w-full h-1 bg-primary/80 animate-bounce" style={{
                animation: 'scanLine 2s linear infinite'
              }}></div>
            </div>
          )}
          
          {/* Center guidance */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white/80">
              <Icon name="QrCode" size={32} className="mx-auto mb-2" />
              <p className="text-sm font-medium">
                {isScanning ? 'Scanning...' : 'Position QR code here'}
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Camera Status Indicator */}
      <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm rounded-lg px-3 py-2">
        <div className="flex items-center space-x-2">
          <Icon 
            name={getCameraStatusIcon()} 
            size={16} 
            className={cameraStatus === 'active' ? 'text-success' : 
                      cameraStatus === 'error' ? 'text-error' : 'text-warning'} 
          />
          <span className="text-white text-sm">{getCameraStatusMessage()}</span>
        </div>
      </div>
      {/* Scan Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <div className="flex items-center space-x-4">
          <Button
            variant={isScanning ? "destructive" : "default"}
            size="lg"
            onClick={onToggleScanning}
            disabled={cameraStatus !== 'active'}
            iconName={isScanning ? "Square" : "Play"}
            iconPosition="left"
            className="bg-black/70 backdrop-blur-sm border-white/20 hover:bg-black/80"
          >
            {isScanning ? 'Stop Scanning' : 'Start Scanning'}
          </Button>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={initializeCamera}
            className="bg-black/70 backdrop-blur-sm border-white/20 hover:bg-black/80 text-white"
          >
            <Icon name="RotateCcw" size={20} />
          </Button>
        </div>
      </div>
      {/* Detection Success Overlay */}
      {detectedQR && (
        <div className="absolute inset-0 bg-success/20 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-success text-success-foreground rounded-lg p-6 text-center animate-fade-in">
            <Icon name="CheckCircle" size={48} className="mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">QR Code Detected!</h3>
            <p className="text-sm opacity-90">Class: {detectedQR?.classId}</p>
            <p className="text-sm opacity-90">Room: {detectedQR?.roomNumber}</p>
          </div>
        </div>
      )}
      {/* Camera Error State */}
      {cameraStatus === 'error' && (
        <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
          <div className="text-center text-white p-6">
            <Icon name="CameraOff" size={48} className="mx-auto mb-4 text-error" />
            <h3 className="text-lg font-semibold mb-2">Camera Unavailable</h3>
            <p className="text-sm opacity-80 mb-4">
              Please allow camera access to scan QR codes
            </p>
            <Button
              variant="outline"
              onClick={initializeCamera}
              iconName="Camera"
              iconPosition="left"
              className="border-white/20 text-white hover:bg-white/10"
            >
              Retry Camera Access
            </Button>
          </div>
        </div>
      )}
      <style jsx>{`
        @keyframes scanLine {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(400%); }
        }
      `}</style>
    </div>
  );
};

export default CameraViewfinder;