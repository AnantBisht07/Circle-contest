import React from 'react';
import { CircleMember } from '../../types/circle';

interface ActivitySectionProps {
  member: CircleMember;
}

interface ActivityMetric {
  label: string;
  value: number;
  max: number;
  color: string;
  icon: React.ReactNode;
}

const CircularProgress: React.FC<{ value: number; max: number; color: string; size?: number }> = ({
  value,
  max,
  color,
  size = 120,
}) => {
  const percentage = (value / max) * 100;
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg className="transform -rotate-90" width={size} height={size}>
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke="#374151"
          strokeWidth="8"
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r="45"
          stroke={color}
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{value}</div>
          <div className="text-xs text-gray-400">/ {max}</div>
        </div>
      </div>
    </div>
  );
};

const ActivityCard: React.FC<ActivityMetric> = ({ label, value, max, color, icon }) => {
  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl group">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gray-800 border border-gray-700 group-hover:border-cyan-500/50 transition-all duration-300">
          {icon}
        </div>
        <h3 className="text-sm font-semibold text-white">{label}</h3>
      </div>
      <div className="flex items-center justify-center">
        <CircularProgress value={value} max={max} color="#06b6d4" size={100} />
      </div>
    </div>
  );
};

export const ActivitySection: React.FC<ActivitySectionProps> = ({ member }) => {
  // Safety function to ensure score is a number
  const getScoreValue = (score: any): number => {
    if (typeof score === 'number') return score;
    if (typeof score === 'string') return parseFloat(score) || 0;
    return 0;
  };

  const activityMetrics: ActivityMetric[] = [
    {
      label: 'Presence Score',
      value: getScoreValue(member.presence_score),
      max: 10,
      color: 'border-cyan-500',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
        </svg>
      ),
    },
    {
      label: 'Participation Score',
      value: getScoreValue(member.participation_score),
      max: 10,
      color: 'border-cyan-500',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
        </svg>
      ),
    },
    {
      label: 'Contribution Score',
      value: getScoreValue(member.contribution_score),
      max: 10,
      color: 'border-cyan-500',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
    },
    {
      label: 'Connection Score',
      value: getScoreValue(member.connection_score),
      max: 10,
      color: 'border-cyan-500',
      icon: (
        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">Activity Statistics</h2>
        </div>
        <div className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold border border-cyan-500/50">
          Score: {getScoreValue(member.activity_score)} / 10
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-white border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-3xl font-bold text-cyan-400">{member.posts_count}</span>
          </div>
          <p className="text-gray-400 font-medium">Posts Created</p>
        </div>

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-white border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span className="text-3xl font-bold text-cyan-400">{member.comments_count}</span>
          </div>
          <p className="text-gray-400 font-medium">Comments Made</p>
        </div>

        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 text-white border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 group">
          <div className="flex items-center justify-between mb-2">
            <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-3xl font-bold text-cyan-400">{getScoreValue(member.activity_score)}</span>
          </div>
          <p className="text-gray-400 font-medium">Overall Activity</p>
        </div>
      </div>

      {/* Detailed Scores */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Performance Breakdown</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {activityMetrics.map((metric, index) => (
            <ActivityCard key={index} {...metric} />
          ))}
        </div>
      </div>

      {/* Insights */}
      <div className="mt-6 bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
        <div className="flex items-start gap-3">
          <svg className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
          <div>
            <p className="text-sm font-semibold text-white mb-1">Activity Insight</p>
            <p className="text-sm text-gray-400">
              {getScoreValue(member.activity_score) >= 7
                ? "Excellent engagement! You're an active member of the community."
                : getScoreValue(member.activity_score) >= 4
                ? "Good progress! Keep participating to boost your activity score."
                : "Start engaging more with posts and comments to increase your activity score."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
