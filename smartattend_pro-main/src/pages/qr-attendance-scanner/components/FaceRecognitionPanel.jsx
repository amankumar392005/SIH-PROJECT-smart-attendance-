import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FaceRecognitionPanel = ({ isActive, onVerificationComplete, studentData }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [verificationStatus, setVerificationStatus] = useState('inactive');
  const [progress, setProgress] = useState(0);
  const [faceDetected, setFaceDetected] = useState(false);

  useEffect(() => {
    if (isActive) {
      initializeFaceRecognition();
    } else {
      cleanup();
    }
    
    return cleanup;
  }, [isActive]);

  const cleanup = () => {
    if (videoRef?.current && videoRef?.current?.srcObject) {
      const tracks = videoRef?.current?.srcObject?.getTracks();
      tracks?.forEach(track => track?.stop());
    }
    setVerificationStatus('inactive');
    setProgress(0);
    setFaceDetected(false);
  };

  const initializeFaceRecognition = async () => {
    try {
      setVerificationStatus('initializing');
      
      const stream = await navigator.mediaDevices?.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 640 },
          height: { ideal: 480 }
        }
      });
      
      if (videoRef?.current) {
        videoRef.current.srcObject = stream;
        setVerificationStatus('ready');
        startFaceDetection();
      }
    } catch (error) {
      console.error('Face recognition initialization error:', error);
      setVerificationStatus('error');
    }
  };

  const startFaceDetection = () => {
    setVerificationStatus('detecting');
    
    // Simulate face detection process
    const detectionInterval = setInterval(() => {
      setProgress(prev => {
        const newProgress = prev + 10;
        
        if (newProgress >= 50 && !faceDetected) {
          setFaceDetected(true);
          setVerificationStatus('verifying');
        }
        
        if (newProgress >= 100) {
          clearInterval(detectionInterval);
          completeFaceVerification();
        }
        
        return Math.min(newProgress, 100);
      });
    }, 200);
  };

  const completeFaceVerification = () => {
    // Simulate verification result
    const isVerified = Math.random() > 0.1; // 90% success rate
    
    if (isVerified) {
      setVerificationStatus('verified');
      setTimeout(() => {
        onVerificationComplete({
          success: true,
          confidence: 0.95,
          timestamp: new Date()?.toISOString(),
          biometricId: 'face_' + Date.now()
        });
      }, 1000);
    } else {
      setVerificationStatus('failed');
      setTimeout(() => {
        setProgress(0);
        setFaceDetected(false);
        setVerificationStatus('ready');
      }, 3000);
    }
  };

  const getStatusMessage = () => {
    switch (verificationStatus) {
      case 'inactive':
        return 'Face recognition inactive';
      case 'initializing':
        return 'Initializing camera...';
      case 'ready':
        return 'Position your face in the frame';
      case 'detecting':
        return 'Detecting face...';
      case 'verifying':
        return 'Verifying identity...';
      case 'verified':
        return 'Face verified successfully!';
      case 'failed':
        return 'Verification failed. Please try again.';
      case 'error':
        return 'Camera access error';
      default:
        return 'Unknown status';
    }
  };

  const getStatusColor = () => {
    switch (verificationStatus) {
      case 'verified':
        return 'text-success';
      case 'failed': 
      case 'error':
        return 'text-error';
      case 'detecting': 
      case 'verifying':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  if (!isActive) {
    return (
      <div className="bg-muted/50 rounded-lg p-6 text-center">
        <Icon name="User" size={48} className="mx-auto mb-4 text-muted-foreground" />
        <h3 className="font-semibold text-muted-foreground mb-2">Face Recognition</h3>
        <p className="text-sm text-muted-foreground">
          Complete QR scanning to activate face verification
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-card-foreground flex items-center space-x-2">
          <Icon name="User" size={20} />
          <span>Face Verification</span>
        </h3>
        <div className={`text-sm font-medium ${getStatusColor()}`}>
          {getStatusMessage()}
        </div>
      </div>
      <div className="relative">
        {/* Face Recognition Video */}
        <div className="relative w-full h-64 bg-gray-900 rounded-lg overflow-hidden mb-4">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]"
          />
          
          {/* Face Detection Overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className={`relative w-48 h-48 rounded-full border-4 transition-all duration-300 ${
              faceDetected ? 'border-success' : 'border-white/50'
            }`}>
              {/* Face outline guide */}
              <div className="absolute inset-4 rounded-full border-2 border-dashed border-white/30"></div>
              
              {faceDetected && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Icon name="CheckCircle" size={32} className="text-success" />
                </div>
              )}
            </div>
          </div>

          {/* Status Overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-black/70 backdrop-blur-sm rounded-lg p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm">{getStatusMessage()}</span>
                <span className="text-white text-sm">{progress}%</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-300 ${
                    verificationStatus === 'verified' ? 'bg-success' :
                    verificationStatus === 'failed' ? 'bg-error' : 'bg-primary'
                  }`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Student Information */}
        {studentData && (
          <div className="bg-muted/50 rounded-lg p-3 mb-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <Icon name="User" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-medium text-sm">{studentData?.name}</h4>
                <p className="text-xs text-muted-foreground">ID: {studentData?.studentId}</p>
              </div>
            </div>
          </div>
        )}

        {/* Verification Result */}
        {verificationStatus === 'verified' && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 text-center">
            <Icon name="CheckCircle" size={32} className="mx-auto mb-2 text-success" />
            <h4 className="font-semibold text-success mb-1">Verification Successful</h4>
            <p className="text-sm text-success/80">Face recognition completed</p>
          </div>
        )}

        {verificationStatus === 'failed' && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4 text-center">
            <Icon name="XCircle" size={32} className="mx-auto mb-2 text-error" />
            <h4 className="font-semibold text-error mb-1">Verification Failed</h4>
            <p className="text-sm text-error/80">Please ensure good lighting and face the camera</p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setProgress(0);
                setFaceDetected(false);
                setVerificationStatus('ready');
                startFaceDetection();
              }}
              className="mt-3"
            >
              Try Again
            </Button>
          </div>
        )}

        {verificationStatus === 'error' && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4 text-center">
            <Icon name="AlertCircle" size={32} className="mx-auto mb-2 text-error" />
            <h4 className="font-semibold text-error mb-1">Camera Error</h4>
            <p className="text-sm text-error/80">Unable to access front camera</p>
            <Button
              variant="outline"
              size="sm"
              onClick={initializeFaceRecognition}
              className="mt-3"
            >
              Retry
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FaceRecognitionPanel;