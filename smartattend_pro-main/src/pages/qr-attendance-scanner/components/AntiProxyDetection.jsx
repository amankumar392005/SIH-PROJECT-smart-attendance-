import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const AntiProxyDetection = ({ onProxyDetected, className = '' }) => {
  const [detectionStatus, setDetectionStatus] = useState('initializing');
  const [proxyChecks, setProxyChecks] = useState([]);
  const [riskScore, setRiskScore] = useState(0);
  const [detectionResults, setDetectionResults] = useState(null);
  const [scanningPattern, setScanningPattern] = useState([]);

  useEffect(() => {
    initializeProxyDetection();
    
    const interval = setInterval(() => {
      updateScanningPattern();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const initializeProxyDetection = async () => {
    setDetectionStatus('scanning');
    
    const checks = [
      { name: 'IP Analysis', status: 'checking', risk: 0 },
      { name: 'Behavioral Pattern', status: 'checking', risk: 0 },
      { name: 'Device Consistency', status: 'checking', risk: 0 },
      { name: 'Location Correlation', status: 'checking', risk: 0 },
      { name: 'Timing Analysis', status: 'checking', risk: 0 }
    ];

    setProxyChecks(checks);

    // Simulate proxy detection checks
    for (let i = 0; i < checks?.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
      
      const updatedChecks = [...checks];
      const riskLevel = Math.random();
      
      updatedChecks[i] = {
        ...updatedChecks?.[i],
        status: riskLevel > 0.8 ? 'flagged' : riskLevel > 0.6 ? 'warning' : 'passed',
        risk: Math.round(riskLevel * 100),
        details: getCheckDetails(updatedChecks?.[i]?.name, riskLevel)
      };
      
      setProxyChecks([...updatedChecks]);
    }

    // Calculate overall risk score
    const totalRisk = checks?.reduce((sum, check) => sum + (check?.risk || 0), 0);
    const avgRisk = totalRisk / checks?.length;
    setRiskScore(avgRisk);

    // Determine final result
    const finalResult = {
      isProxy: avgRisk > 70,
      riskLevel: avgRisk > 70 ? 'high' : avgRisk > 40 ? 'medium' : 'low',
      confidence: Math.round(avgRisk),
      timestamp: new Date()?.toISOString(),
      flaggedChecks: checks?.filter(c => c?.status === 'flagged')?.length
    };

    setDetectionResults(finalResult);
    setDetectionStatus('complete');
    
    onProxyDetected(finalResult);
  };

  const getCheckDetails = (checkName, riskLevel) => {
    const details = {
      'IP Analysis': {
        low: 'IP address appears legitimate',
        medium: 'IP from shared network detected',
        high: 'Known proxy/VPN IP detected'
      },
      'Behavioral Pattern': {
        low: 'Normal scanning behavior',
        medium: 'Slightly irregular timing patterns',
        high: 'Suspicious rapid scanning detected'
      },
      'Device Consistency': {
        low: 'Device fingerprint consistent',
        medium: 'Minor device inconsistencies',
        high: 'Device fingerprint mismatch'
      },
      'Location Correlation': {
        low: 'Location data consistent',
        medium: 'Location accuracy concerns',
        high: 'Location spoofing detected'
      },
      'Timing Analysis': {
        low: 'Natural interaction timing',
        medium: 'Automated-like timing patterns',
        high: 'Bot-like behavior detected'
      }
    };

    const level = riskLevel > 0.7 ? 'high' : riskLevel > 0.4 ? 'medium' : 'low';
    return details?.[checkName]?.[level] || 'Analysis complete';
  };

  const updateScanningPattern = () => {
    setScanningPattern(prev => {
      const newPattern = [...prev, {
        timestamp: Date.now(),
        action: 'scan_attempt',
        duration: Math.random() * 1000 + 500
      }]?.slice(-10); // Keep last 10 entries
      
      return newPattern;
    });
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'passed':
        return 'CheckCircle';
      case 'warning':
        return 'AlertTriangle';
      case 'flagged':
        return 'XCircle';
      case 'checking':
        return 'Clock';
      default:
        return 'HelpCircle';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'passed':
        return 'text-success';
      case 'warning':
        return 'text-warning';
      case 'flagged':
        return 'text-error';
      case 'checking':
        return 'text-muted-foreground';
      default:
        return 'text-muted-foreground';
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
          <Icon name="Shield" size={20} />
          <span>Anti-Proxy Detection</span>
        </h3>
        <div className="flex items-center space-x-2">
          <Icon 
            name={detectionStatus === 'complete' ? 'CheckCircle' : 
                  detectionStatus === 'error' ? 'XCircle' : 'Clock'} 
            size={16} 
            className={detectionStatus === 'complete' ? 'text-success' : 
                      detectionStatus === 'error' ? 'text-error' : 'text-warning'}
          />
          <span className="text-xs font-medium">
            {detectionStatus === 'complete' ? 'Complete' :
             detectionStatus === 'error' ? 'Error' : 
             detectionStatus === 'scanning' ? 'Scanning...' : 'Initializing...'}
          </span>
        </div>
      </div>
      <div className="space-y-4">
        {/* Risk Score */}
        {detectionResults && (
          <div className={`p-3 rounded-lg border ${getRiskLevelBg(detectionResults?.riskLevel)}`}>
            <div className="flex items-center justify-between mb-2">
              <h4 className={`font-medium text-sm ${getRiskLevelColor(detectionResults?.riskLevel)}`}>
                Risk Assessment
              </h4>
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${
                  detectionResults?.riskLevel === 'low' ? 'bg-success' :
                  detectionResults?.riskLevel === 'medium' ? 'bg-warning' : 'bg-error'
                }`}></div>
                <span className={`text-sm font-medium ${getRiskLevelColor(detectionResults?.riskLevel)}`}>
                  {detectionResults?.riskLevel?.toUpperCase()}
                </span>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {detectionResults?.isProxy ? 'Proxy/VPN detected' : 'No proxy detected'}
              </span>
              <span className="text-xs font-medium">
                Confidence: {detectionResults?.confidence}%
              </span>
            </div>
            
            {/* Risk Score Bar */}
            <div className="w-full h-2 bg-muted rounded-full overflow-hidden mt-2">
              <div 
                className={`h-full transition-all duration-500 ${
                  detectionResults?.riskLevel === 'low' ? 'bg-success' :
                  detectionResults?.riskLevel === 'medium' ? 'bg-warning' : 'bg-error'
                }`}
                style={{ width: `${detectionResults?.confidence}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Detection Checks */}
        <div className="space-y-2">
          <h4 className="font-medium text-sm text-card-foreground">Security Checks</h4>
          {proxyChecks?.map((check, index) => (
            <div key={index} className="p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={getStatusIcon(check?.status)} 
                    size={16} 
                    className={getStatusColor(check?.status)}
                  />
                  <span className="font-medium text-sm">{check?.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {check?.risk !== undefined && (
                    <span className="text-xs text-muted-foreground">
                      {check?.risk}% risk
                    </span>
                  )}
                  <div className={`px-2 py-1 rounded text-xs font-medium ${
                    check?.status === 'passed' ? 'bg-success/20 text-success' :
                    check?.status === 'warning' ? 'bg-warning/20 text-warning' :
                    check?.status === 'flagged'? 'bg-error/20 text-error' : 'bg-muted/20 text-muted-foreground'
                  }`}>
                    {check?.status}
                  </div>
                </div>
              </div>
              {check?.details && (
                <p className="text-xs text-muted-foreground mt-1">{check?.details}</p>
              )}
            </div>
          ))}
        </div>

        {/* Scanning Pattern Analysis */}
        {scanningPattern?.length > 0 && (
          <div className="space-y-2">
            <h4 className="font-medium text-sm text-card-foreground">Behavioral Analysis</h4>
            <div className="p-3 bg-muted/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground">Scan Attempts</span>
                <span className="text-xs font-medium">{scanningPattern?.length}/10</span>
              </div>
              
              {/* Pattern Visualization */}
              <div className="flex items-end space-x-1 h-8 mb-2">
                {scanningPattern?.map((pattern, index) => (
                  <div
                    key={index}
                    className="bg-primary/60 rounded-sm flex-1"
                    style={{ 
                      height: `${Math.max(10, (pattern?.duration / 1500) * 100)}%`,
                      opacity: 1 - (index * 0.1)
                    }}
                  ></div>
                ))}
              </div>
              
              <div className="text-xs text-muted-foreground">
                Average timing: {scanningPattern?.length > 0 ? 
                  Math.round(scanningPattern?.reduce((sum, p) => sum + p?.duration, 0) / scanningPattern?.length) : 0}ms
              </div>
            </div>
          </div>
        )}

        {/* Alert Messages */}
        {detectionResults?.isProxy && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-3">
            <div className="flex items-start space-x-2">
              <Icon name="AlertTriangle" size={16} className="text-error mt-0.5" />
              <div>
                <h4 className="font-medium text-sm text-error">Proxy/VPN Detected</h4>
                <p className="text-xs text-error/80 mt-1">
                  This scan attempt has been flagged for potential proxy usage. 
                  Attendance will not be recorded until verification is complete.
                </p>
                <div className="mt-2 text-xs text-error/60">
                  Flagged checks: {detectionResults?.flaggedChecks} of {proxyChecks?.length}
                </div>
              </div>
            </div>
          </div>
        )}

        {detectionResults && !detectionResults?.isProxy && detectionResults?.riskLevel === 'low' && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-3">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} className="text-success" />
              <span className="text-sm font-medium text-success">
                No proxy detected - Scan verified as legitimate
              </span>
            </div>
          </div>
        )}

        {/* Refresh Detection */}
        <button
          onClick={initializeProxyDetection}
          disabled={detectionStatus === 'scanning' || detectionStatus === 'initializing'}
          className="w-full p-2 text-sm text-primary hover:bg-primary/10 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
        >
          <Icon name="RefreshCw" size={16} />
          <span>
            {detectionStatus === 'scanning' || detectionStatus === 'initializing' ? 'Scanning...' : 'Re-run Detection'}
          </span>
        </button>
      </div>
    </div>
  );
};

export default AntiProxyDetection;