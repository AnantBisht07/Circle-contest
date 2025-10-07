import axios from 'axios';
import { CircleMember, Course, UserDashboardData } from '../types/circle';

// Backend API URL (our server will proxy requests to Circle.so to avoid CORS)
const BACKEND_API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Cache to store raw API responses for course data extraction
 * Key: member email, Value: raw API response with space_memberships
 */
const memberDataCache = new Map<string, any>();

/**
 * Create API client for our backend server
 * Backend will proxy requests to Circle.so Admin API v2
 */
const createBackendApiClient = () => {
  console.log('🔧 Creating backend API client');
  console.log('🌐 Backend URL:', BACKEND_API_URL);

  return axios.create({
    baseURL: BACKEND_API_URL,
    headers: {
      'Content-Type': 'application/json',
    },
  });
};

/**
 * Helper function to extract profile field values from Circle.so response
 */
const extractProfileFields = (profileFields: any[]): any => {
  const fields: any = {};

  if (!Array.isArray(profileFields)) return fields;

  profileFields.forEach((field: any) => {
    const key = field.key;
    const value = field.community_member_profile_field?.display_value ||
                  field.community_member_profile_field?.text ||
                  field.community_member_profile_field?.textarea || '';

    if (key && value) {
      fields[key] = value;
    }
  });

  return fields;
};

/**
 * Map Circle.so API response to CircleMember interface
 * Circle.so returns: first_name, last_name, profile_fields array, etc.
 */
const mapToCircleMember = (data: any, email: string): CircleMember => {
  // Extract profile fields
  const profileFields = extractProfileFields(data.profile_fields || []);

  // Construct full name from first_name and last_name
  const fullName = [data.first_name, data.last_name].filter(Boolean).join(' ') ||
                   data.name ||
                   email.split('@')[0];

  // Log all available fields to see what Circle.so provides
  console.log('🔍 Available fields in Circle.so response:', Object.keys(data));
  console.log('📊 Checking for points/gamification fields:', {
    total_points: data.total_points,
    points: data.points,
    score: data.score,
    karma: data.karma,
    reputation: data.reputation,
    posts_count: data.posts_count,
    comments_count: data.comments_count
  });
  console.log('🏅 Checking for badge/tag fields:', {
    member_tags: data.member_tags,
    tags: data.tags,
    badges: data.badges,
    achievements: data.achievements,
    memberTagsType: typeof data.member_tags,
    memberTagsLength: Array.isArray(data.member_tags) ? data.member_tags.length : 'not array'
  });
  console.log('🎮 Gamification stats:', data.gamification_stats);
  console.log('📚 Course/Space enrollment data:', {
    spaces: data.spaces,
    space_memberships: data.space_memberships,
    course_progresses: data.course_progresses,
    enrolled_courses: data.enrolled_courses,
    courses: data.courses
  });

  // Extract points from gamification_stats object (Circle.so stores it here)
  const gamificationStats = data.gamification_stats || {};
  const totalPoints = gamificationStats.total_points ?? data.total_points ?? data.points ?? 0;
  const currentLevel = gamificationStats.current_level ?? data.current_level ?? 1;
  const levelName = gamificationStats.current_level_name ?? data.level_name ?? `Level ${currentLevel}`;
  const levelProgress = gamificationStats.level_progress ?? data.level_progress ?? 0;
  const pointsToNextLevel = gamificationStats.points_to_next_level ?? data.points_to_next_level ?? 100;

  return {
    id: data.id || 0,
    name: fullName,
    email: email,
    headline: data.headline || profileFields.headline || null,
    bio: data.bio || profileFields.bio || null,
    avatar_url: data.avatar_url || null,
    location: data.location || profileFields.location || null,
    profile_url: data.profile_url || `https://app.circle.so`,
    posts_count: data.posts_count || 0,
    comments_count: data.comments_count || 0,
    last_seen_at: data.last_seen_at || new Date().toISOString(),
    created_at: data.created_at || new Date().toISOString(),
    total_points: totalPoints,
    current_level: currentLevel,
    level_name: levelName,
    level_progress: levelProgress,
    points_to_next_level: pointsToNextLevel,
    activity_score: data.activity_score || 0,
    presence_score: data.presence_score || 0,
    participation_score: data.participation_score || 0,
    contribution_score: data.contribution_score || 0,
    connection_score: data.connection_score || 0,
    member_tags: data.member_tags || data.tags || [],
    flattened_profile_fields: profileFields,
  };
};

/**
 * Fetch user data from Circle.so Admin API v2 by email
 */
export const fetchUserByEmailFromAdmin = async (email: string): Promise<CircleMember | null> => {
  try {
    console.log('🔍 Fetching user data via backend proxy');
    console.log('📧 Email:', email);
    console.log('🌐 Backend URL:', BACKEND_API_URL);

    const apiClient = createBackendApiClient();

    // Call our backend endpoint which will proxy to Circle.so
    console.log('📡 Calling: GET /api/member-data?email=' + email);
    const response = await apiClient.get('/api/member-data', {
      params: { email }
    });

    console.log('✅ API Response received');
    console.log('📦 Response status:', response.status);
    console.log('📦 Response headers:', response.headers);
    console.log('📦 Full response data:', JSON.stringify(response.data, null, 2));

    // Circle.so /search endpoint returns a single user object (not an array)
    const userData = response.data;

    if (userData && typeof userData === 'object' && userData.id) {
      console.log('✅ Found user in API response');
      console.log('📋 User ID:', userData.id);
      console.log('📋 User Name:', userData.first_name, userData.last_name);

      // Cache the raw API response for course data extraction
      memberDataCache.set(email, userData);
      console.log('💾 Cached member data for email:', email);

      const mappedMember = mapToCircleMember(userData, email);
      console.log('✅ Mapped member data:', {
        id: mappedMember.id,
        name: mappedMember.name,
        email: mappedMember.email,
        avatar_url: mappedMember.avatar_url ? 'Present ✅' : 'Missing ❌',
        total_points: mappedMember.total_points,
        current_level: mappedMember.current_level,
        posts_count: mappedMember.posts_count,
        comments_count: mappedMember.comments_count,
        badges: mappedMember.member_tags.length
      });
      return mappedMember;
    }

    console.warn('⚠️ No user found for email:', email);
    console.warn('⚠️ API returned invalid data');
    throw new Error(`User not found in Circle.so community: ${email}`);
  } catch (error: any) {
    console.error('❌ ========== API ERROR DETAILS ==========');
    console.error('❌ Error message:', error.message);
    console.error('❌ Error status:', error.response?.status);
    console.error('❌ Error status text:', error.response?.statusText);
    console.error('❌ Error response data:', JSON.stringify(error.response?.data, null, 2));
    console.error('❌ Error response headers:', error.response?.headers);
    console.error('❌ Request URL:', error.config?.url);
    console.error('❌ Request params:', error.config?.params);
    console.error('❌ Request headers:', error.config?.headers);
    console.error('❌ =======================================');

    throw new Error(
      error.response?.data?.message ||
      error.response?.data?.error ||
      `Failed to fetch user data from Circle.so: ${error.message}`
    );
  }
};

/**
 * Fetch user data by email - main function
 */
export const fetchUserByEmail = async (email: string, _accessToken?: string): Promise<CircleMember | null> => {
  // Use the admin API v2 to fetch user by email
  // Access token is not needed since we're using admin API with admin token
  // We keep the parameter for backward compatibility but don't use it
  return fetchUserByEmailFromAdmin(email);
};

/**
 * Fetch user data by member ID
 * TODO: Implement via backend proxy when needed
 */
export const fetchUserById = async (_memberId: number): Promise<CircleMember> => {
  throw new Error('Not implemented - use backend proxy');
};

/**
 * Fetch all courses from Circle.so
 * TODO: Implement via backend proxy when needed
 */
export const fetchCourses = async (): Promise<Course[]> => {
  // TODO: Implement via backend proxy when needed
  return [];
};

/**
 * Map Circle.so space memberships to Course interface
 * In Circle.so, courses are implemented as "Spaces"
 */
const mapSpaceMembershipsToCourses = (rawData: any): Course[] => {
  console.log('🔄 Mapping space memberships to courses...');

  const courses: Course[] = [];

  // Check for space_memberships array
  const spaceMemberships = rawData.space_memberships || [];
  console.log('📚 Found space_memberships:', Array.isArray(spaceMemberships) ? spaceMemberships.length : 0);

  if (!Array.isArray(spaceMemberships) || spaceMemberships.length === 0) {
    console.log('⚠️ No space_memberships found, checking other fields...');
    console.log('Available fields:', Object.keys(rawData));
    return [];
  }

  spaceMemberships.forEach((membership: any, index: number) => {
    try {
      const space = membership.space || {};
      console.log(`📖 Processing space ${index + 1}:`, {
        id: space.id,
        name: space.name,
        type: space.space_type,
        is_course: space.is_course
      });

      // Only include spaces that are courses
      if (space.is_course || space.space_type === 'course') {
        const lessonsCount = space.lessons_count || space.posts_count || 0;
        const completedCount = membership.completed_lessons_count || membership.progress || 0;
        const progressPercentage = lessonsCount > 0
          ? Math.round((completedCount / lessonsCount) * 100)
          : 0;

        // Determine status based on progress
        let status: 'not_started' | 'in_progress' | 'completed' = 'not_started';
        if (completedCount === 0) {
          status = 'not_started';
        } else if (completedCount >= lessonsCount) {
          status = 'completed';
        } else {
          status = 'in_progress';
        }

        const course: Course = {
          id: space.id || index + 1,
          name: space.name || `Course ${index + 1}`,
          description: space.description || space.about || '',
          lessons_count: lessonsCount,
          completed_lessons_count: completedCount,
          progress_percentage: progressPercentage,
          thumbnail_url: space.cover_image_url || space.image_url || undefined,
          status: status,
        };

        console.log('✅ Mapped course:', course.name, `(${progressPercentage}%)`);
        courses.push(course);
      }
    } catch (err) {
      console.error(`❌ Error mapping space ${index}:`, err);
    }
  });

  console.log(`✅ Total courses mapped: ${courses.length}`);
  return courses;
};

/**
 * Fetch member's course progress via backend API
 */
export const fetchMemberCourses = async (memberId: number, memberEmail?: string): Promise<Course[]> => {
  try {
    console.log('📚 Fetching courses for member:', memberId);

    // Note: Circle.so Admin API v2 doesn't provide course enrollment data
    // The API response doesn't include space_memberships or course_progresses
    // even when requested with include parameter

    console.log('⚠️ Circle.so Admin API does not expose course enrollment data');
    console.log('📋 Returning empty array - UI will show "not enrolled" message');

    return [];

  } catch (error: any) {
    console.error('❌ Error fetching member courses:', error);
    return [];
  }
};

/**
 * Create mock courses for development
 */
const createMockCourses = (): Course[] => {
  return [
    {
      id: 1,
      name: 'React Fundamentals',
      description: 'Learn the basics of React including components, props, and state management',
      lessons_count: 20,
      completed_lessons_count: 15,
      progress_percentage: 75,
      thumbnail_url: undefined,
      status: 'in_progress',
    },
    {
      id: 2,
      name: 'TypeScript Essentials',
      description: 'Master TypeScript basics and advanced typing concepts',
      lessons_count: 20,
      completed_lessons_count: 18,
      progress_percentage: 90,
      thumbnail_url: undefined,
      status: 'in_progress',
    },
    {
      id: 3,
      name: 'Node.js Backend Development',
      description: 'Build scalable backend applications with Node.js and Express',
      lessons_count: 25,
      completed_lessons_count: 12,
      progress_percentage: 48,
      thumbnail_url: undefined,
      status: 'in_progress',
    },
  ];
};

/**
 * Fetch complete dashboard data for a user
 */
export const fetchDashboardData = async (email: string, accessToken?: string): Promise<UserDashboardData> => {
  try {
    console.log('📊 Fetching dashboard data for:', email);
    console.log('🔑 Access token present:', !!accessToken);

    // First, get the user data (using access token if available)
    const member = await fetchUserByEmail(email, accessToken);

    if (!member) {
      throw new Error('User not found');
    }

    console.log('✅ User data fetched:', member.name);

    // Then, fetch their courses from cached data (courses are extracted from space_memberships)
    let courses: Course[] = [];
    try {
      courses = await fetchMemberCourses(member.id, member.email);
      console.log('✅ Courses fetched:', courses.length);
    } catch (error) {
      console.warn('⚠️ Could not fetch courses, continuing without them');
    }

    return {
      member,
      courses,
    };
  } catch (error) {
    console.error('❌ Error fetching dashboard data:', error);
    throw error;
  }
};
