import React from 'react';

export const DashboardSkeleton: React.FC = () => {
  return (
    <div className="flex h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {/* Sidebar Skeleton */}
      <aside className="w-72 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-950 border-r border-gray-800/50 p-6 space-y-4 animate-pulse">
        <div className="h-12 bg-gray-800/50 rounded-xl"></div>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-14 bg-gray-800/50 rounded-xl"></div>
        ))}
      </aside>

      {/* Main Content Skeleton */}
      <div className="flex-1 overflow-y-auto p-8 space-y-6 animate-pulse">
        {/* Profile Header Skeleton */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 p-8">
          <div className="flex items-start gap-6">
            <div className="w-24 h-24 bg-gray-700/50 rounded-2xl"></div>
            <div className="flex-1 space-y-3">
              <div className="h-8 w-64 bg-gray-700/50 rounded"></div>
              <div className="h-4 w-80 bg-gray-700/50 rounded"></div>
              <div className="h-4 w-48 bg-gray-700/50 rounded"></div>
            </div>
          </div>
        </div>

        {/* Stats Cards Skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 p-6">
              <div className="h-12 w-12 bg-gray-700/50 rounded-xl mb-4"></div>
              <div className="h-4 w-24 bg-gray-700/50 rounded mb-2"></div>
              <div className="h-8 w-20 bg-gray-700/50 rounded"></div>
            </div>
          ))}
        </div>

        {/* Level Progress Skeleton */}
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 p-8">
          <div className="h-6 w-40 bg-gray-700/50 rounded mb-6"></div>
          <div className="h-3 w-full bg-gray-700/50 rounded-full mb-2"></div>
          <div className="h-4 w-48 bg-gray-700/50 rounded"></div>
        </div>

        {/* Content Grid Skeleton */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 p-6">
              <div className="h-6 w-40 bg-gray-700/50 rounded mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 w-full bg-gray-700/50 rounded"></div>
                <div className="h-4 w-5/6 bg-gray-700/50 rounded"></div>
                <div className="h-4 w-4/6 bg-gray-700/50 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const CardSkeleton: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl border border-gray-700/50 p-6 animate-pulse">
      <div className="h-5 w-32 bg-gray-700/50 rounded mb-4"></div>
      <div className="h-4 w-full bg-gray-700/50 rounded mb-2"></div>
      <div className="h-4 w-5/6 bg-gray-700/50 rounded"></div>
    </div>
  );
};
