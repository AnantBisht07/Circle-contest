import React from 'react';
import { CircleMember } from '../../types/circle';

interface LearningProfileProps {
  member: CircleMember;
}

export const LearningProfile: React.FC<LearningProfileProps> = ({ member }) => {
  const profileFields = member.flattened_profile_fields || {};

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
          <svg className="w-6 h-6 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">Learning Profile</h2>
      </div>

      <div className="space-y-6">
        {/* Bio Section */}
        {(member.bio || profileFields.bio) && (
          <div className="bg-gradient-to-br from-teal-50 to-cyan-50 rounded-xl p-6 border border-teal-100">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-teal-500 rounded-lg flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-teal-900 mb-2">About Me</h3>
                <p className="text-gray-700 leading-relaxed">
                  {member.bio || profileFields.bio}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Learning Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Primary Learning Goal */}
          {profileFields.primary_learning_goal && (
            <div className="bg-gradient-to-br from-white to-blue-50 rounded-xl p-6 border-2 border-blue-200 hover:border-blue-300 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-gray-700">Primary Learning Goal</h3>
              </div>
              <p className="text-gray-900 font-medium text-lg">
                {profileFields.primary_learning_goal}
              </p>
            </div>
          )}

          {/* Years of Experience */}
          {profileFields.years_of_experience && (
            <div className="bg-gradient-to-br from-white to-purple-50 rounded-xl p-6 border-2 border-purple-200 hover:border-purple-300 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                  <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-sm font-semibold text-gray-700">Years of Experience</h3>
              </div>
              <p className="text-gray-900 font-medium text-lg">
                {profileFields.years_of_experience}
              </p>
            </div>
          )}
        </div>

        {/* Topics of Interest */}
        {profileFields.TOI && (
          <div className="bg-gradient-to-br from-white to-green-50 rounded-xl p-6 border-2 border-green-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
              </div>
              <h3 className="text-sm font-semibold text-gray-700">Topics of Interest</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {profileFields.TOI.split(',').map((topic, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gradient-to-r from-green-500 to-teal-500 text-white rounded-full text-sm font-medium shadow-sm hover:shadow-md transition-all hover:scale-105"
                >
                  {topic.trim()}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Additional Profile Fields */}
        {Object.keys(profileFields).length > 0 && (
          <div className="bg-gradient-to-br from-gray-50 to-slate-50 rounded-xl p-6 border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Additional Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(profileFields).map(([key, value]) => {
                // Skip already displayed fields
                if (['primary_learning_goal', 'TOI', 'years_of_experience', 'bio'].includes(key) || !value) {
                  return null;
                }
                return (
                  <div key={key} className="bg-white rounded-lg p-4 border border-gray-200">
                    <p className="text-xs font-semibold text-gray-500 mb-1 uppercase">
                      {key.replace(/_/g, ' ')}
                    </p>
                    <p className="text-gray-900 font-medium">{value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Empty State */}
        {Object.keys(profileFields).length === 0 && !member.bio && (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Complete Your Learning Profile</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-4">
              Add information about your learning goals, interests, and experience to personalize your dashboard.
            </p>
            <button className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-all font-medium shadow-md hover:shadow-lg">
              Update Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
