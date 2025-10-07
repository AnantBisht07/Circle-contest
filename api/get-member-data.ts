import { Request, Response } from 'express';
import axios from 'axios';

/**
 * Get member data from Circle.so by email
 * This endpoint proxies requests to Circle.so Admin API v2 to avoid CORS issues
 */
export default async function getMemberDataHandler(req: Request, res: Response) {
  try {
    const { email } = req.query;

    // Validate email parameter
    if (!email || typeof email !== 'string') {
      return res.status(400).json({
        error: 'Email parameter is required',
        message: 'Please provide a valid email address',
      });
    }

    console.log('📧 Fetching member data for:', email);

    // Get Circle.so Admin API token from environment
    const adminToken = process.env.CIRCLE_ADMIN_API_TOKEN || process.env.VITE_CIRCLE_ADMIN_API_TOKEN;

    if (!adminToken) {
      console.error('❌ Circle Admin API token not found in environment');
      return res.status(500).json({
        error: 'Server configuration error',
        message: 'Circle API token not configured',
      });
    }

    console.log('🔑 Admin token:', adminToken.substring(0, 10) + '...');

    // Call Circle.so Admin API v2
    const circleApiUrl = 'https://app.circle.so/api/admin/v2/community_members/search';

    console.log('📡 Calling Circle.so API:', circleApiUrl);

    // Try to include space_memberships and avatar in the response
    const params: any = {
      email,
      // Include related data if Circle.so supports it
      include: 'space_memberships,course_progresses,spaces,avatar'
    };

    console.log('📧 Query params:', params);

    const response = await axios.get(circleApiUrl, {
      params,
      headers: {
        'Authorization': `Bearer ${adminToken}`,
        'Content-Type': 'application/json',
      },
    });

    console.log('✅ Circle.so API response received');
    console.log('📦 Status:', response.status);

    // Check if we have member data and if avatar_url is missing
    const memberData = response.data;
    if (memberData && memberData.id && !memberData.avatar_url) {
      console.log('🖼️ Avatar URL is null, trying to fetch from v1 API...');

      try {
        // Try v1 API to get full member profile with avatar using member ID
        const v1Response = await axios.get(`https://app.circle.so/api/v1/community_members/${memberData.id}`, {
          headers: {
            'Authorization': `Bearer ${adminToken}`,
            'Content-Type': 'application/json',
          },
        });

        if (v1Response.data && v1Response.data.avatar_url) {
          console.log('✅ Got avatar from v1 API:', v1Response.data.avatar_url);
          memberData.avatar_url = v1Response.data.avatar_url;
        } else {
          console.log('⚠️ v1 API also returned null avatar_url');
        }
      } catch (v1Error: any) {
        console.log('⚠️ Could not fetch avatar from v1 API:', v1Error.message);
      }
    }

    console.log('📦 Final avatar_url:', memberData.avatar_url || 'null');
    console.log('📦 Data:', JSON.stringify(memberData, null, 2));

    // Return the data from Circle.so (with potentially updated avatar_url)
    return res.status(200).json(memberData);

  } catch (error: any) {
    console.error('❌ Error fetching member data:');
    console.error('❌ Message:', error.message);
    console.error('❌ Status:', error.response?.status);
    console.error('❌ Response:', error.response?.data);

    // Handle different error scenarios
    if (error.response) {
      // Circle.so API returned an error response
      return res.status(error.response.status).json({
        error: 'Circle.so API error',
        message: error.response.data?.message || error.response.data?.error || 'Failed to fetch member data',
        details: error.response.data,
      });
    } else if (error.request) {
      // Request was made but no response received
      return res.status(503).json({
        error: 'Service unavailable',
        message: 'Unable to reach Circle.so API',
      });
    } else {
      // Something else went wrong
      return res.status(500).json({
        error: 'Internal server error',
        message: error.message || 'An unexpected error occurred',
      });
    }
  }
}
