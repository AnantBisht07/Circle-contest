import axios from 'axios';

export interface CircleAuthResponse {
  authorized: boolean;
  message: string;
  accessToken?: string;
}

/**
 * Verify if a user is a Circle community member
 * @param email - User's email address
 * @returns Promise with authorization result
 */
export const verifyCircleMember = async (email: string): Promise<CircleAuthResponse> => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001';

    const response = await axios.post<CircleAuthResponse>(
      `${apiUrl}/api/verify-member`,
      { email },
      {
        headers: {
          'Content-Type': 'application/json',
        },
      }
    );

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response) {
      return error.response.data as CircleAuthResponse;
    }

    // Handle network or unexpected errors
    return {
      authorized: false,
      message: 'Network error. Please check your connection and try again.',
    };
  }
};
