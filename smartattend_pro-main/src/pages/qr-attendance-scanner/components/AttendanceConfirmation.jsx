import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AttendanceConfirmation = ({ 
  attendanceData, 
  onConfirm, 
  onRetry, 
  isVisible, 
  className = '' 
}) => {
  const [confirmationStatus, setConfirmationStatus] = useState('pending');
  const [countdown, setCountdown] = useState(10);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (isVisible && attendanceData) {
      setConfirmationStatus('pending');
      setCountdown(10);
      
      // Auto-confirm countdown
      const timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleAutoConfirm();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isVisible, attendanceData]);

  const handleAutoConfirm = () => {
    if (attendanceData?.success) {
      handleConfirm();
    }
  };

  const handleConfirm = () => {
    setConfirmationStatus('confirming');
    
    // Simulate server confirmation
    setTimeout(() => {
      setConfirmationStatus('confirmed');
      onConfirm({
        ...attendanceData,
        confirmedAt: new Date()?.toISOString(),
        confirmationId: 'conf_' + Date.now()
      });
    }, 2000);
  };

  const handleRetry = () => {
    setConfirmationStatus('pending');
    setCountdown(10);
    onRetry();
  };

  const formatTimestamp = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const getVerificationScore = () => {
    if (!attendanceData) return 0;
    
    let score = 0;
    if (attendanceData?.qrVerified) score += 25;
    if (attendanceData?.faceVerified) score += 25;
    if (attendanceData?.locationVerified) score += 25;
    if (attendanceData?.deviceVerified) score += 25;
    
    return score;
  };

  if (!isVisible || !attendanceData) return null;

  return (
    <div className={`fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 ${className}`}>
      <div className="bg-card border border-border rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className={`p-6 border-b border-border ${
          attendanceData?.success ? 'bg-success/10' : 'bg-error/10'
        }`}>
          <div className="flex items-center space-x-3">
            <div className={`p-3 rounded-full ${
              attendanceData?.success ? 'bg-success text-success-foreground' : 'bg-error text-error-foreground'
            }`}>
              <Icon 
                name={attendanceData?.success ? 'CheckCircle' : 'XCircle'} 
                size={32} 
              />
            </div>
            <div>
              <h2 className={`text-xl font-semibold ${
                attendanceData?.success ? 'text-success' : 'text-error'
              }`}>
                {attendanceData?.success ? 'Attendance Verified!' : 'Verification Failed'}
              </h2>
              <p className="text-sm text-muted-foreground">
                {attendanceData?.success ? 
                  'Your attendance has been successfully recorded' : 'Please try again or contact support'}
              </p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Student Information */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-3">Student Information</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Name:</span>
                <span className="text-sm font-medium">{attendanceData?.studentName || 'John Doe'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Student ID:</span>
                <span className="text-sm font-medium">{attendanceData?.studentId || 'STU2024001'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Class:</span>
                <span className="text-sm font-medium">{attendanceData?.className || 'Computer Science 101'}</span>
              </div>
            </div>
          </div>

          {/* Session Details */}
          <div className="bg-muted/50 rounded-lg p-4">
            <h3 className="font-semibold text-sm mb-3">Session Details</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Room:</span>
                <span className="text-sm font-medium">{attendanceData?.roomNumber || 'A-204'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Time:</span>
                <span className="text-sm font-medium">
                  {formatTimestamp(attendanceData?.timestamp || new Date()?.toISOString())}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Teacher:</span>
                <span className="text-sm font-medium">{attendanceData?.teacherName || 'Prof. Smith'}</span>
              </div>
            </div>
          </div>

          {/* Verification Status */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm">Verification Status</h3>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  getVerificationScore() === 100 ? 'bg-success' :
                  getVerificationScore() >= 75 ? 'bg-warning' : 'bg-error'
                }`}></div>
                <span className="text-sm font-medium">{getVerificationScore()}%</span>
              </div>
            </div>

            <div className="space-y-2">
              {[
                { key: 'qrVerified', label: 'QR Code Scan', icon: 'QrCode' },
                { key: 'faceVerified', label: 'Face Recognition', icon: 'User' },
                { key: 'locationVerified', label: 'Location Check', icon: 'MapPin' },
                { key: 'deviceVerified', label: 'Device Verification', icon: 'Smartphone' }
              ]?.map((check) => (
                <div key={check?.key} className="flex items-center justify-between p-2 bg-muted/30 rounded">
                  <div className="flex items-center space-x-2">
                    <Icon name={check?.icon} size={16} className="text-muted-foreground" />
                    <span className="text-sm">{check?.label}</span>
                  </div>
                  <Icon 
                    name={attendanceData?.[check?.key] ? 'CheckCircle' : 'XCircle'} 
                    size={16} 
                    className={attendanceData?.[check?.key] ? 'text-success' : 'text-error'}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Additional Details */}
          <div className="space-y-2">
            <button
              onClick={() => setShowDetails(!showDetails)}
              className="flex items-center space-x-2 text-sm text-primary hover:text-primary/80 transition-colors"
            >
              <Icon name={showDetails ? 'ChevronUp' : 'ChevronDown'} size={16} />
              <span>{showDetails ? 'Hide' : 'Show'} Technical Details</span>
            </button>

            {showDetails && (
              <div className="bg-muted/30 rounded-lg p-3 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Session ID:</span>
                  <span className="font-mono">{attendanceData?.sessionId || 'session_' + Date.now()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Device ID:</span>
                  <span className="font-mono">{attendanceData?.deviceId || 'dev_abc123'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Location Accuracy:</span>
                  <span>{attendanceData?.locationAccuracy || '±5m'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Confidence Score:</span>
                  <span>{attendanceData?.confidenceScore || '95%'}</span>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="space-y-3">
            {attendanceData?.success ? (
              <>
                {confirmationStatus === 'pending' && (
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-3">
                      Auto-confirming in {countdown} seconds...
                    </p>
                    <div className="flex space-x-3">
                      <Button
                        variant="default"
                        onClick={handleConfirm}
                        loading={confirmationStatus === 'confirming'}
                        className="flex-1"
                        iconName="Check"
                        iconPosition="left"
                      >
                        Confirm Now
                      </Button>
                      <Button
                        variant="outline"
                        onClick={handleRetry}
                        className="flex-1"
                        iconName="RotateCcw"
                        iconPosition="left"
                      >
                        Scan Again
                      </Button>
                    </div>
                  </div>
                )}

                {confirmationStatus === 'confirming' && (
                  <div className="text-center">
                    <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-3"></div>
                    <p className="text-sm text-muted-foreground">Saving attendance record...</p>
                  </div>
                )}

                {confirmationStatus === 'confirmed' && (
                  <div className="text-center">
                    <Icon name="CheckCircle" size={48} className="mx-auto mb-3 text-success" />
                    <p className="text-sm font-medium text-success mb-3">
                      Attendance confirmed and saved!
                    </p>
                    <Button
                      variant="default"
                      onClick={() => window.location.href = '/student-dashboard'}
                      className="w-full"
                      iconName="Home"
                      iconPosition="left"
                    >
                      Return to Dashboard
                    </Button>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-3">
                <div className="bg-error/10 border border-error/20 rounded-lg p-3">
                  <h4 className="font-medium text-sm text-error mb-1">Verification Issues</h4>
                  <ul className="text-xs text-error/80 space-y-1">
                    {!attendanceData?.qrVerified && <li>• QR code scan failed or invalid</li>}
                    {!attendanceData?.faceVerified && <li>• Face recognition verification failed</li>}
                    {!attendanceData?.locationVerified && <li>• Location outside classroom boundaries</li>}
                    {!attendanceData?.deviceVerified && <li>• Device verification or proxy detected</li>}
                  </ul>
                </div>
                
                <div className="flex space-x-3">
                  <Button
                    variant="default"
                    onClick={handleRetry}
                    className="flex-1"
                    iconName="RotateCcw"
                    iconPosition="left"
                  >
                    Try Again
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => window.location.href = '/student-dashboard'}
                    className="flex-1"
                    iconName="Home"
                    iconPosition="left"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceConfirmation;