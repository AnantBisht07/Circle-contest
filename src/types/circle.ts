// Circle.so API Types and Interfaces

export interface CircleMember {
  id: number;
  name: string;
  email: string;
  headline: string | null;
  bio: string | null;
  avatar_url: string | null;
  location: string | null;
  profile_url: string;
  posts_count: number;
  comments_count: number;
  last_seen_at: string;
  created_at: string;
  total_points: number;
  current_level: number;
  level_name: string;
  level_progress: number;
  points_to_next_level: number;
  activity_score: number;
  presence_score: number;
  participation_score: number;
  contribution_score: number;
  connection_score: number;
  member_tags: string[];
  flattened_profile_fields: {
    primary_learning_goal?: string;
    TOI?: string; // Topics of Interest
    years_of_experience?: string;
    bio?: string;
    [key: string]: string | undefined;
  };
}

export interface Course {
  id: number;
  name: string;
  description: string;
  lessons_count: number;
  completed_lessons_count: number;
  progress_percentage: number;
  thumbnail_url?: string;
  status: 'not_started' | 'in_progress' | 'completed';
}

export interface CircleMemberSearchResponse {
  community_members: CircleMember[];
  total_count: number;
}

export interface CircleCoursesResponse {
  courses: Course[];
  total_count: number;
}

export interface UserDashboardData {
  member: CircleMember;
  courses: Course[];
}
