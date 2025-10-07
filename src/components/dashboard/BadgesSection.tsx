import React from 'react';
import { CircleMember } from '../../types/circle';

interface BadgesSectionProps {
  member: CircleMember;
}

const badgeIcons: { [key: string]: string } = {
  'beginner': '🌱',
  'intermediate': '🌿',
  'advanced': '🌳',
  'expert': '🏆',
  'contributor': '✨',
  'helper': '🤝',
  'mentor': '👨‍🏫',
  'creator': '🎨',
  'active': '⚡',
  'dedicated': '💪',
  'leader': '👑',
  'innovator': '💡',
  'achiever': '🎯',
  'scholar': '📚',
  'master': '🔥',
};

const getBadgeIcon = (tag: any): string => {
  // Handle non-string tags
  if (!tag || typeof tag !== 'string') {
    return '🏅'; // Default badge icon
  }

  const lowerTag = tag.toLowerCase();
  for (const [key, icon] of Object.entries(badgeIcons)) {
    if (lowerTag.includes(key)) {
      return icon;
    }
  }
  return '🏅'; // Default badge icon
};

const getBadgeColor = (index: number): string => {
  const colors = [
    'from-cyan-600 to-cyan-500',
    'from-cyan-500 to-cyan-400',
    'from-cyan-600 to-cyan-400',
    'from-cyan-700 to-cyan-500',
    'from-cyan-500 to-cyan-300',
    'from-cyan-600 to-cyan-300',
  ];
  return colors[index % colors.length];
};

export const BadgesSection: React.FC<BadgesSectionProps> = ({ member }) => {
  const badges = member.member_tags || [];

  // Debug: Log badge data to see what we're receiving
  console.log('🏅 Badge data:', {
    rawBadges: member.member_tags,
    badgesLength: badges.length,
    firstBadge: badges[0],
    badgeTypes: badges.map(b => typeof b)
  });

  if (badges.length === 0) {
    return (
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">Badges & Achievements</h2>
        </div>

        <div className="text-center py-12">
          <div className="w-24 h-24 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">No badges yet</h3>
          <p className="text-gray-400 max-w-md mx-auto">
            Start learning and participating in the community to earn badges and showcase your achievements!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-xl p-8 border border-gray-700/50 transition-all duration-300 hover:border-cyan-500/50">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-white">Badges & Achievements</h2>
        </div>
        <div className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-full text-sm font-semibold border border-cyan-500/50">
          {badges.length} {badges.length === 1 ? 'Badge' : 'Badges'}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((badge, index) => {
          // Extract badge text from various possible formats
          let badgeText = 'Badge';

          if (typeof badge === 'string') {
            badgeText = badge;
          } else if (typeof badge === 'object' && badge !== null) {
            // If badge is an object, try to find a name/label/title field
            const badgeObj = badge as any;
            badgeText = badgeObj.name || badgeObj.label || badgeObj.title || badgeObj.tag ||
                       JSON.stringify(badge).slice(0, 20);
          }

          return (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1"
            >
              {/* Badge Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative">
                <div className={`bg-gradient-to-br ${getBadgeColor(index)} w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto shadow-lg shadow-cyan-500/30 group-hover:scale-110 group-hover:shadow-cyan-500/50 transition-all duration-300`}>
                  <span className="text-3xl">{getBadgeIcon(badgeText)}</span>
                </div>

                <h3 className="text-center font-bold text-white text-lg mb-1 capitalize">
                  {badgeText.replace(/_/g, ' ')}
                </h3>

                <div className="w-12 h-1 bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full mx-auto"></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Achievement Progress Hint */}
      <div className="mt-6 bg-gray-800/50 rounded-lg p-4 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300">
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-gray-400">
            <span className="font-semibold text-white">Keep going!</span> Complete more courses and engage with the community to unlock more badges.
          </p>
        </div>
      </div>
    </div>
  );
};
