import React, { useEffect, useState } from 'react';
import { CircleMember } from '../../types/circle';

interface LevelProgressProps {
  member: CircleMember;
}

export const LevelProgress: React.FC<LevelProgressProps> = ({ member }) => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    // Animate progress bar on mount
    const timer = setTimeout(() => {
      setAnimatedProgress(member.level_progress);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 2000);
    }, 300);

    return () => clearTimeout(timer);
  }, [member.level_progress]);

  const totalPointsForNextLevel = member.total_points + member.points_to_next_level;

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 overflow-hidden border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
      {/* Confetti Effect */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="confetti"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.5}s`,
                background: ['#06b6d4', '#22d3ee', '#67e8f9', '#a5f3fc'][Math.floor(Math.random() * 4)],
              }}
            />
          ))}
        </div>
      )}

      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-white text-2xl font-bold mb-1">Your Learning Journey</h2>
            <p className="text-gray-400">Keep up the great work!</p>
          </div>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-full p-3 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
            <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        </div>

        {/* Level Display */}
        <div className="bg-gray-800/50 backdrop-blur-md rounded-xl p-6 mb-6 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-gray-400 text-sm mb-1">Current Level</p>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-white">
                  {member.current_level}
                </span>
                <span className="text-2xl font-semibold text-gray-400">
                  {member.level_name || `Level ${member.current_level}`}
                </span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm mb-1">Total Points</p>
              <p className="text-3xl font-bold text-cyan-400">
                {member.total_points.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-white font-medium">
                Progress to Level {member.current_level + 1}
              </span>
              <span className="text-sm text-white font-bold">
                {Math.round(member.level_progress)}%
              </span>
            </div>
            <div className="relative h-4 bg-gray-700/50 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="absolute top-0 left-0 h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-cyan-500/30"
                style={{ width: `${animatedProgress}%` }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
              </div>
            </div>
          </div>

          {/* Points Info */}
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-400">
              {member.total_points.toLocaleString()} / {totalPointsForNextLevel.toLocaleString()} points
            </span>
            <span className="text-cyan-400 font-semibold flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              {member.points_to_next_level.toLocaleString()} to next level
            </span>
          </div>
        </div>

        {/* Motivational Message */}
        <div className="flex items-center gap-3 bg-gray-800/50 backdrop-blur-md rounded-lg p-4 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-gradient-to-r from-cyan-600 to-cyan-500 rounded-full flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
          <div>
            <p className="text-white font-medium">
              {member.points_to_next_level < 100
                ? "You're almost there! Just a few more points to level up!"
                : `Keep learning! ${member.points_to_next_level} points until your next achievement.`}
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .confetti {
          position: absolute;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          animation: fall 2s linear forwards;
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
      `}</style>
    </div>
  );
};
