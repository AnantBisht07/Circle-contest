import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchDashboardData } from '../services/circleApi';
import { UserDashboardData } from '../types/circle';
import { DashboardSkeleton } from './dashboard/LoadingSkeleton';
import { Sidebar } from './dashboard/Sidebar';
import { ProfileHeader } from './dashboard/ProfileHeader';
import { QuickStats } from './dashboard/QuickStats';
import { LevelProgress } from './dashboard/LevelProgress';
import { BadgesSection } from './dashboard/BadgesSection';
import { CoursesSection } from './dashboard/CoursesSection';
import { ActivitySection } from './dashboard/ActivitySection';
import { LearningProfile } from './dashboard/LearningProfile';

const Dashboard: React.FC = () => {
  const { user, logout, updateMemberData } = useAuth();
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<UserDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState('overview');

  useEffect(() => {
    const loadDashboardData = async () => {
      if (!user?.email) {
        navigate('/');
        return;
      }

      try {
        setLoading(true);
        setError(null);
        console.log('=== DASHBOARD DATA FETCH ===');
        console.log('📧 Email:', user.email);
        console.log('🔐 Access Token:', user.accessToken ? 'Present ✅' : 'Missing ❌');
        console.log('🔑 Token value:', user.accessToken ? user.accessToken.substring(0, 20) + '...' : 'N/A');
        console.log('🔄 Fetching FRESH data from Circle.so API (no cache)');

        const data = await fetchDashboardData(user.email, user.accessToken);

        console.log('📦 Data received:', {
          memberName: data.member.name,
          memberEmail: data.member.email,
          avatar: data.member.avatar_url ? 'Present ✅' : 'Missing ❌',
          totalPoints: data.member.total_points,
          level: data.member.current_level,
          courses: data.courses.length
        });

        setDashboardData(data);
        updateMemberData(data.member);
      } catch (err: any) {
        console.error('❌ Error loading dashboard:', err);
        setError(err.message || 'Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.email, user?.accessToken]);

  const handleLogout = () => {
    console.log('🚪 Logging out...');
    logout();
    console.log('✅ Logout complete, redirecting to /');
    navigate('/', { replace: true });
    // Force reload to clear any cached state
    window.location.href = '/';
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !dashboardData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 flex items-center justify-center">
        <div className="max-w-md w-full mx-4">
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-2xl p-8 border border-red-500/30">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-500/30">
              <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white text-center mb-2">
              Oops! Something went wrong
            </h2>
            <p className="text-gray-400 text-center mb-6">
              {error || 'Unable to load your dashboard data.'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => window.location.reload()}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-cyan-600 to-cyan-500 text-white rounded-xl hover:from-cyan-500 hover:to-cyan-400 transition-all duration-300 font-medium shadow-lg shadow-cyan-500/20"
              >
                Try Again
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-xl hover:bg-gray-700 hover:border-cyan-500/50 transition-all duration-300 font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { member, courses } = dashboardData;

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return (
          <div className="space-y-6">
            <ProfileHeader member={member} />
            <QuickStats member={member} />
            <LevelProgress member={member} />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CoursesSection courses={courses} />
              <BadgesSection member={member} />
            </div>
            <ActivitySection member={member} />
          </div>
        );
      case 'courses':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
              <h2 className="text-3xl font-bold text-white mb-2">My Courses</h2>
              <p className="text-gray-400">Track your learning journey</p>
            </div>
            <CoursesSection courses={courses} />
          </div>
        );
      case 'achievements':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
              <h2 className="text-3xl font-bold text-white mb-2">Achievements</h2>
              <p className="text-gray-400">Your badges and accomplishments</p>
            </div>
            <BadgesSection member={member} />
            <LevelProgress member={member} />
          </div>
        );
      case 'activity':
        return (
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-8 border border-gray-700/50">
              <h2 className="text-3xl font-bold text-white mb-2">Activity Stats</h2>
              <p className="text-gray-400">Your engagement metrics</p>
            </div>
            <ActivitySection member={member} />
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <ProfileHeader member={member} />
            <LearningProfile member={member} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
