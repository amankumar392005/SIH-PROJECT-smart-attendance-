import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EmergencyAlertBanner from '../../components/ui/EmergencyAlertBanner';
import LocationStatusIndicator from '../../components/ui/LocationStatusIndicator';
import AttendanceQuickActions from '../../components/ui/AttendanceQuickActions';
import CameraViewfinder from './components/CameraViewfinder';
import FaceRecognitionPanel from './components/FaceRecognitionPanel';
import ProximityDetection from './components/ProximityDetection';
import GeofencingValidator from './components/GeofencingValidator';
import DeviceFingerprinting from './components/DeviceFingerprinting';
import AntiProxyDetection from './components/AntiProxyDetection';
import AttendanceConfirmation from './components/AttendanceConfirmation';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const QRAttendanceScanner = () => {
  const [userRole] = useState(localStorage.getItem('userRole') || 'student');
  const [scanningStep, setScanningStep] = useState('qr-scan');
  const [isScanning, setIsScanning] = useState(false);
  const [verificationData, setVerificationData] = useState({
    qrVerified: false,
    faceVerified: false,
    locationVerified: false,
    proximityVerified: false,
    deviceVerified: false,
    proxyDetected: false
  });
  const [attendanceResult, setAttendanceResult] = useState(null);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock student data
  const studentData = {
    name: "John Doe",
    studentId: "STU2024001",
    email: "john.doe@university.edu",
    class: "Computer Science 101",
    semester: "Fall 2024"
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleQRDetected = (qrData) => {
    console.log('QR Code detected:', qrData);
    setVerificationData(prev => ({ ...prev, qrVerified: true }));
    setScanningStep('face-recognition');
    setIsScanning(false);
  };

  const handleFaceVerified = (faceData) => {
    console.log('Face verified:', faceData);
    setVerificationData(prev => ({ ...prev, faceVerified: faceData?.success }));
    setScanningStep('location-check');
  };

  const handleLocationVerified = (locationData) => {
    console.log('Location verified:', locationData);
    setVerificationData(prev => ({ ...prev, locationVerified: locationData?.success }));
  };

  const handleProximityVerified = (proximityData) => {
    console.log('Proximity verified:', proximityData);
    setVerificationData(prev => ({ ...prev, proximityVerified: proximityData?.bluetooth }));
  };

  const handleDeviceVerified = (deviceData) => {
    console.log('Device verified:', deviceData);
    setVerificationData(prev => ({ 
      ...prev, 
      deviceVerified: deviceData?.success,
      proxyDetected: deviceData?.flagged || false
    }));
  };

  const handleProxyDetected = (proxyData) => {
    console.log('Proxy detection result:', proxyData);
    setVerificationData(prev => ({ 
      ...prev, 
      proxyDetected: proxyData?.isProxy
    }));
    
    // Complete verification process
    completeAttendanceVerification();
  };

  const completeAttendanceVerification = () => {
    const isSuccessful = verificationData?.qrVerified && 
                        verificationData?.faceVerified && 
                        verificationData?.locationVerified && 
                        !verificationData?.proxyDetected;

    const result = {
      success: isSuccessful,
      timestamp: new Date()?.toISOString(),
      studentName: studentData?.name,
      studentId: studentData?.studentId,
      className: studentData?.class,
      roomNumber: 'A-204',
      teacherName: 'Prof. Smith',
      sessionId: 'session_' + Date.now(),
      deviceId: 'device_' + Date.now(),
      locationAccuracy: '±3m',
      confidenceScore: '96%',
      ...verificationData
    };

    setAttendanceResult(result);
    setShowConfirmation(true);
  };

  const handleConfirmAttendance = (confirmationData) => {
    console.log('Attendance confirmed:', confirmationData);
    // Redirect to dashboard after successful confirmation
    setTimeout(() => {
      window.location.href = '/student-dashboard';
    }, 2000);
  };

  const handleRetryScanning = () => {
    setVerificationData({
      qrVerified: false,
      faceVerified: false,
      locationVerified: false,
      proximityVerified: false,
      deviceVerified: false,
      proxyDetected: false
    });
    setScanningStep('qr-scan');
    setShowConfirmation(false);
    setAttendanceResult(null);
  };

  const getStepStatus = (step) => {
    switch (step) {
      case 'qr-scan':
        return verificationData?.qrVerified ? 'completed' : 
               scanningStep === 'qr-scan' ? 'active' : 'pending';
      case 'face-recognition':
        return verificationData?.faceVerified ? 'completed' : 
               scanningStep === 'face-recognition' ? 'active' : 'pending';
      case 'location-check':
        return verificationData?.locationVerified ? 'completed' : 
               scanningStep === 'location-check' ? 'active' : 'pending';
      default:
        return 'pending';
    }
  };

  const getStepIcon = (step, status) => {
    if (status === 'completed') return 'CheckCircle';
    if (status === 'active') return 'Clock';
    
    switch (step) {
      case 'qr-scan': return 'QrCode';
      case 'face-recognition': return 'User';
      case 'location-check': return 'MapPin';
      default: return 'Circle';
    }
  };

  const getStepColor = (status) => {
    switch (status) {
      case 'completed': return 'text-success';
      case 'active': return 'text-primary';
      default: return 'text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <EmergencyAlertBanner userRole={userRole} />
      <Header userRole={userRole} onToggleSidebar={() => {}} />
      <div className="pt-16">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Page Header */}
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">
                  QR Attendance Scanner
                </h1>
                <p className="text-muted-foreground">
                  Complete multi-factor verification to mark your attendance
                </p>
              </div>
              <div className="text-right">
                <div className="text-sm text-muted-foreground">Current Time</div>
                <div className="text-lg font-semibold text-foreground">
                  {currentTime?.toLocaleTimeString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  {currentTime?.toLocaleDateString()}
                </div>
              </div>
            </div>
          </div>

          {/* Verification Progress */}
          <div className="bg-card border border-border rounded-lg p-4 mb-6">
            <h2 className="font-semibold text-card-foreground mb-4">Verification Progress</h2>
            <div className="flex items-center space-x-4">
              {[
                { key: 'qr-scan', label: 'QR Scan' },
                { key: 'face-recognition', label: 'Face ID' },
                { key: 'location-check', label: 'Location' }
              ]?.map((step, index) => {
                const status = getStepStatus(step?.key);
                return (
                  <React.Fragment key={step?.key}>
                    <div className="flex items-center space-x-2">
                      <div className={`p-2 rounded-full ${
                        status === 'completed' ? 'bg-success text-success-foreground' :
                        status === 'active' ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        <Icon name={getStepIcon(step?.key, status)} size={16} />
                      </div>
                      <div>
                        <div className={`text-sm font-medium ${getStepColor(status)}`}>
                          {step?.label}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {status === 'completed' ? 'Verified' :
                           status === 'active' ? 'In Progress' : 'Pending'}
                        </div>
                      </div>
                    </div>
                    {index < 2 && (
                      <div className={`flex-1 h-0.5 ${
                        getStepStatus(['qr-scan', 'face-recognition', 'location-check']?.[index + 1]) === 'completed' ||
                        (getStepStatus(['qr-scan', 'face-recognition', 'location-check']?.[index + 1]) === 'active' && status === 'completed')
                          ? 'bg-success' : 'bg-muted'
                      }`}></div>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Scanner Area */}
            <div className="lg:col-span-2 space-y-6">
              {/* QR Scanner */}
              {scanningStep === 'qr-scan' && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-card-foreground">
                      Step 1: Scan QR Code
                    </h2>
                    <div className="text-sm text-muted-foreground">
                      Position the QR code within the frame
                    </div>
                  </div>
                  
                  <CameraViewfinder
                    onQRDetected={handleQRDetected}
                    isScanning={isScanning}
                    onToggleScanning={setIsScanning}
                  />
                </div>
              )}

              {/* Face Recognition */}
              {scanningStep === 'face-recognition' && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-card-foreground">
                      Step 2: Face Verification
                    </h2>
                    <div className="text-sm text-muted-foreground">
                      Look directly at the camera
                    </div>
                  </div>
                  
                  <FaceRecognitionPanel
                    isActive={scanningStep === 'face-recognition'}
                    onVerificationComplete={handleFaceVerified}
                    studentData={studentData}
                  />
                </div>
              )}

              {/* Location Check */}
              {scanningStep === 'location-check' && (
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-card-foreground">
                      Step 3: Location Verification
                    </h2>
                    <div className="text-sm text-muted-foreground">
                      Verifying your location...
                    </div>
                  </div>
                  
                  <GeofencingValidator
                    onLocationVerified={handleLocationVerified}
                  />
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Student Info */}
              <div className="bg-card border border-border rounded-lg p-4">
                <h3 className="font-semibold text-card-foreground mb-3">Student Information</h3>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} className="text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-medium text-sm">{studentData?.name}</div>
                      <div className="text-xs text-muted-foreground">{studentData?.studentId}</div>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    <div>{studentData?.class}</div>
                    <div>{studentData?.semester}</div>
                  </div>
                </div>
              </div>

              {/* Location Status */}
              <LocationStatusIndicator showDetails={false} />

              {/* Proximity Detection */}
              <ProximityDetection onProximityVerified={handleProximityVerified} />

              {/* Device Fingerprinting */}
              <DeviceFingerprinting onDeviceVerified={handleDeviceVerified} />

              {/* Anti-Proxy Detection */}
              <AntiProxyDetection onProxyDetected={handleProxyDetected} />

              {/* Quick Actions */}
              <AttendanceQuickActions userRole={userRole} />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-6 flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={() => window.location.href = '/student-dashboard'}
              iconName="ArrowLeft"
              iconPosition="left"
            >
              Back to Dashboard
            </Button>
            
            <Button
              variant="default"
              onClick={handleRetryScanning}
              iconName="RotateCcw"
              iconPosition="left"
            >
              Reset Scanner
            </Button>
          </div>
        </div>
      </div>
      {/* Attendance Confirmation Modal */}
      <AttendanceConfirmation
        attendanceData={attendanceResult}
        onConfirm={handleConfirmAttendance}
        onRetry={handleRetryScanning}
        isVisible={showConfirmation}
      />
    </div>
  );
};

export default QRAttendanceScanner;