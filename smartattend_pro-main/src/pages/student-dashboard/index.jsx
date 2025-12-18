import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import EmergencyAlertBanner from '../../components/ui/EmergencyAlertBanner';
import AttendanceQuickActions from '../../components/ui/AttendanceQuickActions';
import LocationStatusIndicator from '../../components/ui/LocationStatusIndicator';
import AttendanceOverviewCard from './components/AttendanceOverviewCard';
import SubjectWiseAttendance from './components/SubjectWiseAttendance';
import WeeklyTrendChart from './components/WeeklyTrendChart';
import QRScannerButton from './components/QRScannerButton';
import ProductivitySection from './components/ProductivitySection';
import NotificationPanel from './components/NotificationPanel';
import QuickActionsGrid from './components/QuickActionsGrid';
import Icon from '../../components/AppIcon';


const StudentDashboard = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [userProfile, setUserProfile] = useState({
    name: "Alex Johnson",
    studentId: "STU2024001",
    semester: "6th Semester",
    branch: "Computer Science Engineering",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  });

  // Mock attendance data
  const attendanceData = {
    overall: 82,
    present: 45,
    absent: 8,
    late: 2,
    totalClasses: 55
  };

  // Mock subject-wise data
  const subjectsData = [
    {
      name: "Computer Science",
      attended: 18,
      total: 20,
      percentage: 90,
      nextClass: "Today 2:00 PM"
    },
    {
      name: "Mathematics",
      attended: 14,
      total: 20,
      percentage: 70,
      nextClass: "Tomorrow 10:00 AM"
    },
    {
      name: "Physics",
      attended: 16,
      total: 18,
      percentage: 89,
      nextClass: "Today 4:00 PM"
    },
    {
      name: "English",
      attended: 15,
      total: 17,
      percentage: 88,
      nextClass: "Friday 11:00 AM"
    }
  ];

  // Mock weekly trend data
  const weeklyTrendData = [
    { day: 'Mon', attendance: 85 },
    { day: 'Tue', attendance: 90 },
    { day: 'Wed', attendance: 75 },
    { day: 'Thu', attendance: 95 },
    { day: 'Fri', attendance: 80 },
    { day: 'Sat', attendance: 70 },
    { day: 'Sun', attendance: 85 }
  ];

  // Mock AI recommendations
  const aiRecommendations = [
    {
      id: 1,
      title: "Complete Data Structures Assignment",
      description: "Based on your upcoming exam schedule, focus on completing the binary tree implementation assignment.",
      category: "Assignment",
      priority: "high",
      estimatedTime: "2 hours",
      points: 50,
      reasoning: "This assignment covers 30% of your upcoming exam syllabus and you have a strong foundation in algorithms.",
      resources: ["Textbook Chapter 7", "Online Tutorial", "Practice Problems"]
    },
    {
      id: 2,
      title: "Review Mathematics Concepts",
      description: "Your attendance in Mathematics is below 75%. Review calculus concepts to prepare for the next class.",
      category: "Study",
      priority: "high",
      estimatedTime: "1.5 hours",
      points: 40,
      reasoning: "Improving your Mathematics understanding will help boost your overall academic performance.",
      resources: ["Khan Academy", "Class Notes", "Practice Worksheets"]
    },
    {
      id: 3,
      title: "Physics Lab Report",
      description: "Submit your optics lab report before the deadline to maintain your excellent Physics record.",
      category: "Project",
      priority: "medium",
      estimatedTime: "45 minutes",
      points: 30,
      reasoning: "You have consistently performed well in Physics. This report will help maintain your high grades.",
      resources: ["Lab Manual", "Experiment Data", "Report Template"]
    }
  ];

  // Mock productivity stats
  const productivityStats = {
    today: 3,
    points: 120,
    streak: 7,
    level: 5,
    currentLevelPoints: 450,
    nextLevelPoints: 600
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000); // Update every minute

    return () => clearInterval(timer);
  }, []);

  const getGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Emergency Alert Banner */}
      <EmergencyAlertBanner userRole="student" />
      {/* Header */}
      <Header userRole="student" onToggleSidebar={() => {}} />
      {/* Main Content */}
      <main className="pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Welcome Section */}
          <div className="mb-8">
            <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold mb-2">
                    {getGreeting()}, {userProfile?.name}!
                  </h1>
                  <p className="text-white/90 mb-1">
                    {userProfile?.branch} • {userProfile?.semester}
                  </p>
                  <p className="text-white/80 text-sm">
                    Student ID: {userProfile?.studentId}
                  </p>
                </div>
                <div className="hidden sm:block">
                  <div className="text-right">
                    <div className="text-lg font-semibold">
                      {currentTime?.toLocaleDateString('en-US', { 
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </div>
                    <div className="text-white/90">
                      {currentTime?.toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Dashboard Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Attendance Overview */}
              <AttendanceOverviewCard attendanceData={attendanceData} />
              
              {/* QR Scanner Button */}
              <QRScannerButton />
              
              {/* Weekly Trend Chart */}
              <WeeklyTrendChart weeklyData={weeklyTrendData} />
              
              {/* Productivity Section */}
              <ProductivitySection 
                recommendations={aiRecommendations}
                completedTasks={productivityStats}
              />
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              {/* Location Status */}
              <LocationStatusIndicator showDetails={true} />
              
              {/* Subject-wise Attendance */}
              <SubjectWiseAttendance subjects={subjectsData} />
              
              {/* Notifications */}
              <NotificationPanel />
              
              {/* Quick Actions */}
              <QuickActionsGrid />
              
              {/* Attendance Quick Actions */}
              <AttendanceQuickActions userRole="student" />
            </div>
          </div>

          {/* Bottom Section - Additional Features */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Academic Performance */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-card-foreground">Academic Performance</h3>
                <div className="p-2 bg-success/10 rounded-lg">
                  <Icon name="TrendingUp" size={20} className="text-success" />
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Overall GPA</span>
                  <span className="font-semibold text-success">8.7/10</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Class Rank</span>
                  <span className="font-semibold text-card-foreground">12/120</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Credits Completed</span>
                  <span className="font-semibold text-card-foreground">145/180</span>
                </div>
                
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-muted-foreground">Semester Progress</span>
                    <span className="text-sm font-medium">80%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-success h-full rounded-full transition-all duration-500" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-card-foreground">Upcoming Events</h3>
                <div className="p-2 bg-warning/10 rounded-lg">
                  <Icon name="Calendar" size={20} className="text-warning" />
                </div>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-error rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Mathematics Exam</p>
                    <p className="text-xs text-muted-foreground">Tomorrow, 10:00 AM</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-warning rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Project Submission</p>
                    <p className="text-xs text-muted-foreground">Friday, 11:59 PM</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-card-foreground">Guest Lecture</p>
                    <p className="text-xs text-muted-foreground">Next Monday, 2:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Campus Weather */}
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-card-foreground">Campus Weather</h3>
                <div className="p-2 bg-accent/10 rounded-lg">
                  <Icon name="Sun" size={20} className="text-accent" />
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-card-foreground mb-2">24°C</div>
                <p className="text-sm text-muted-foreground mb-4">Partly Cloudy</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-muted-foreground">Humidity</p>
                    <p className="font-medium text-card-foreground">65%</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Wind</p>
                    <p className="font-medium text-card-foreground">12 km/h</p>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-border">
                  <p className="text-xs text-muted-foreground">
                    Perfect weather for outdoor activities!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;