import { CredentialResponse } from '@react-oauth/google';

/**
 * Decode JWT token to extract user email
 * @param token - JWT token from Google
 * @returns User email or null
 */
export const decodeGoogleToken = (token: string): string | null => {
  try {
    // JWT token structure: header.payload.signature
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );

    const payload = JSON.parse(jsonPayload);
    return payload.email || null;
  } catch (error) {
    console.error('Error decoding Google token:', error);
    return null;
  }
};

/**
 * Extract email from Google OAuth credential response
 * @param credentialResponse - Response from Google OAuth
 * @returns User email or null
 */
export const getEmailFromGoogleResponse = (
  credentialResponse: CredentialResponse
): string | null => {
  if (!credentialResponse.credential) {
    return null;
  }

  return decodeGoogleToken(credentialResponse.credential);
};
