import React, { useState } from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const Header = ({ userRole = 'student', isCollapsed = false, onToggleSidebar }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getNavigationItems = () => {
    const baseItems = {
      student: [
        { label: 'Dashboard', path: '/student-dashboard', icon: 'LayoutDashboard' },
        { label: 'QR Scanner', path: '/qr-attendance-scanner', icon: 'QrCode' },
      ],
      teacher: [
        { label: 'Dashboard', path: '/teacher-dashboard', icon: 'LayoutDashboard' },
        { label: 'QR Scanner', path: '/qr-attendance-scanner', icon: 'QrCode' },
      ],
      admin: [
        { label: 'Dashboard', path: '/admin-control-panel', icon: 'LayoutDashboard' },
        { label: 'Live Location', path: '/live-location-dashboard', icon: 'MapPin' },
        { label: 'QR Scanner', path: '/qr-attendance-scanner', icon: 'QrCode' },
        { label: 'Teacher Panel', path: '/teacher-dashboard', icon: 'Users' },
      ]
    };

    return baseItems?.[userRole] || baseItems?.student;
  };

  const getMoreMenuItems = () => {
    const moreItems = {
      student: [
        { label: 'Settings', path: '/settings', icon: 'Settings' },
        { label: 'Help', path: '/help', icon: 'HelpCircle' },
      ],
      teacher: [
        { label: 'Settings', path: '/settings', icon: 'Settings' },
        { label: 'Reports', path: '/reports', icon: 'FileText' },
        { label: 'Help', path: '/help', icon: 'HelpCircle' },
      ],
      admin: [
        { label: 'Settings', path: '/settings', icon: 'Settings' },
        { label: 'User Management', path: '/user-management', icon: 'UserCog' },
        { label: 'Reports', path: '/reports', icon: 'FileText' },
        { label: 'Help', path: '/help', icon: 'HelpCircle' },
      ]
    };

    return moreItems?.[userRole] || moreItems?.student;
  };

  const navigationItems = getNavigationItems();
  const moreMenuItems = getMoreMenuItems();
  const currentPath = window.location?.pathname;

  const handleNavigation = (path) => {
    window.location.href = path;
    setIsMenuOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    window.location.href = '/login';
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card border-b border-border elevation-1">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo and Brand */}
        <div className="flex items-center space-x-4">
          {onToggleSidebar && (
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </Button>
          )}
          
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="GraduationCap" size={20} color="white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg font-semibold text-foreground">SmartAttend Pro</h1>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Button
              key={item?.path}
              variant={currentPath === item?.path ? "default" : "ghost"}
              size="sm"
              onClick={() => handleNavigation(item?.path)}
              iconName={item?.icon}
              iconPosition="left"
              iconSize={16}
              className="hover-lift"
            >
              {item?.label}
            </Button>
          ))}
          
          {/* More Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              iconName="MoreHorizontal"
              iconSize={16}
            >
              More
            </Button>
            
            {isMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-lg elevation-2 py-2">
                {moreMenuItems?.map((item) => (
                  <button
                    key={item?.path}
                    onClick={() => handleNavigation(item?.path)}
                    className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-popover-foreground hover:bg-muted transition-colors duration-200"
                  >
                    <Icon name={item?.icon} size={16} />
                    <span>{item?.label}</span>
                  </button>
                ))}
                <div className="border-t border-border my-2"></div>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center space-x-3 px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors duration-200"
                >
                  <Icon name="LogOut" size={16} />
                  <span>Logout</span>
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <Icon name={isMenuOpen ? "X" : "Menu"} size={20} />
          </Button>
        </div>
      </div>
      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <nav className="px-4 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition-colors duration-200 ${
                  currentPath === item?.path
                    ? 'bg-primary text-primary-foreground'
                    : 'text-foreground hover:bg-muted'
                }`}
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
            
            <div className="border-t border-border my-3"></div>
            
            {moreMenuItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-foreground hover:bg-muted transition-colors duration-200"
              >
                <Icon name={item?.icon} size={16} />
                <span>{item?.label}</span>
              </button>
            ))}
            
            <div className="border-t border-border my-3"></div>
            
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm text-error hover:bg-error/10 transition-colors duration-200"
            >
              <Icon name="LogOut" size={16} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;