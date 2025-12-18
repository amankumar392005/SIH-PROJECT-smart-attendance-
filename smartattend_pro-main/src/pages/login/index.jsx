import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import InstitutionBranding from './components/InstitutionBranding';
import LoginForm from './components/LoginForm';
import SecurityFeatures from './components/SecurityFeatures';
import RegistrationPrompt from './components/RegistrationPrompt';
import MockCredentialsHelper from './components/MockCredentialsHelper';

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [attemptCount, setAttemptCount] = useState(0);

  // Mock credentials for validation
  const validCredentials = [
    { email: 'john.student@university.edu', password: 'student123', role: 'student' },
    { email: 'sarah.teacher@university.edu', password: 'teacher123', role: 'teacher' },
    { email: 'admin@university.edu', password: 'admin123', role: 'administrator' },
    { email: 'counselor@university.edu', password: 'counselor123', role: 'counselor' }
  ];

  useEffect(() => {
    // Check if user is already logged in
    const authToken = localStorage.getItem('authToken');
    const userRole = localStorage.getItem('userRole');
    
    if (authToken && userRole) {
      redirectToDashboard(userRole);
    }

    // Listen for auto-fill events from MockCredentialsHelper
    const handleFillForm = (event) => {
      const { email, password, role } = event?.detail;
      
      // Fill form fields
      const emailInput = document.querySelector('input[type="email"]');
      const passwordInput = document.querySelector('input[type="password"]');
      const roleSelect = document.querySelector('select');
      
      if (emailInput) emailInput.value = email;
      if (passwordInput) passwordInput.value = password;
      if (roleSelect) roleSelect.value = role;
      
      // Trigger change events
      if (emailInput) emailInput?.dispatchEvent(new Event('input', { bubbles: true }));
      if (passwordInput) passwordInput?.dispatchEvent(new Event('input', { bubbles: true }));
      if (roleSelect) roleSelect?.dispatchEvent(new Event('change', { bubbles: true }));
    };

    window.addEventListener('fillLoginForm', handleFillForm);
    return () => window.removeEventListener('fillLoginForm', handleFillForm);
  }, []);

  const redirectToDashboard = (role) => {
    const dashboardRoutes = {
      student: '/student-dashboard',
      teacher: '/teacher-dashboard',
      administrator: '/admin-control-panel',
      counselor: '/student-dashboard' // Counselors use student dashboard with different permissions
    };
    
    navigate(dashboardRoutes?.[role] || '/student-dashboard');
  };

  const handleLogin = async (formData) => {
    setLoading(true);
    setLoginError('');
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Validate credentials
      const validCredential = validCredentials?.find(
        cred => cred?.email === formData?.email && 
                cred?.password === formData?.password && 
                cred?.role === formData?.role
      );
      
      if (validCredential) {
        // Generate mock auth token
        const authToken = `mock_token_${Date.now()}_${Math.random()?.toString(36)?.substr(2, 9)}`;
        
        // Store authentication data
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('userRole', formData?.role);
        localStorage.setItem('userEmail', formData?.email);
        
        if (formData?.rememberMe) {
          localStorage.setItem('rememberMe', 'true');
        }
        
        // Device fingerprinting simulation
        const deviceFingerprint = {
          userAgent: navigator.userAgent,
          screen: `${screen.width}x${screen.height}`,
          timezone: Intl.DateTimeFormat()?.resolvedOptions()?.timeZone,
          language: navigator.language,
          timestamp: new Date()?.toISOString()
        };
        localStorage.setItem('deviceFingerprint', JSON.stringify(deviceFingerprint));
        
        // Reset attempt count on successful login
        setAttemptCount(0);
        
        // Redirect to appropriate dashboard
        redirectToDashboard(formData?.role);
        
      } else {
        const newAttemptCount = attemptCount + 1;
        setAttemptCount(newAttemptCount);
        
        if (newAttemptCount >= 3) {
          setLoginError('Account temporarily locked due to multiple failed attempts. Please try again in 15 minutes or contact your administrator.');
        } else {
          setLoginError(`Invalid credentials. Please check your email, password, and selected role. ${3 - newAttemptCount} attempts remaining.`);
        }
      }
      
    } catch (error) {
      setLoginError('Login failed. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-card border border-border rounded-2xl shadow-lg p-8">
          <InstitutionBranding />
          
          {loginError && (
            <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-lg">
              <div className="flex items-start space-x-2">
                <div className="w-5 h-5 rounded-full bg-error flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs">!</span>
                </div>
                <p className="text-sm text-error-foreground">{loginError}</p>
              </div>
            </div>
          )}
          
          <LoginForm onSubmit={handleLogin} loading={loading} />
          
          <div className="mt-6">
            <SecurityFeatures />
          </div>
          
          <MockCredentialsHelper />
          
          <RegistrationPrompt />
        </div>
        
        <div className="text-center mt-6 text-xs text-muted-foreground">
          <p>&copy; {new Date()?.getFullYear()} SmartAttend Pro. All rights reserved.</p>
          <div className="flex items-center justify-center space-x-4 mt-2">
            <span>Privacy Policy</span>
            <span>•</span>
            <span>Terms of Service</span>
            <span>•</span>
            <span>Support</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;