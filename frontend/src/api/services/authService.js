import apiClient from '../apiClient';

const authService = {
  /**
   * Login with email/phone and password
   * @param {string} emailOrPhone - User's email or phone number
   * @param {string} password - User's password
   * @returns {Promise} - Promise with user data and tokens
   */
  login: async (emailOrPhone, password) => {
    try {
      // Determine if input is email or phone based on format
      const isEmail = emailOrPhone.includes('@');
      const response = await apiClient.post('/api/auth/jwt/create/', {
        email: isEmail ? emailOrPhone : '',
        phone: !isEmail ? emailOrPhone : '',
        password,
      });
      
      const { access, refresh } = response.data;
      
      // Store tokens in localStorage
      localStorage.setItem('access_token', access);
      localStorage.setItem('refresh_token', refresh);
      
      // Get user data
      const userData = await authService.getCurrentUser();
      
      return userData;
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Register a new user
   * @param {Object} userData - User registration data
   * @returns {Promise} - Promise with registration result
   */
  register: async (userData) => {
    try {
      // Ensure we're sending the correct fields to the backend
      const validUserData = {
        name: userData.name,
        password: userData.password,
        re_password: userData.password, // Djoser requires password confirmation
        role: userData.role || 'user'
      };
      
      // Add email or phone if provided
      if (userData.email) validUserData.email = userData.email;
      if (userData.phone) validUserData.phone = userData.phone;
      
      const response = await apiClient.post('/api/auth/users/', validUserData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Get current user data
   * @returns {Promise} - Promise with user data
   */
  getCurrentUser: async () => {
    try {
      const response = await apiClient.get('/api/auth/users/me/');
      return response.data;
    } catch (error) {
      throw error;
    }
  },
  
  /**
   * Logout user
   */
  logout: () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
  },
  
  /**
   * Check if user is authenticated
   * @returns {boolean} - True if user is authenticated
   */
  isAuthenticated: () => {
    return !!localStorage.getItem('access_token');
  },
  
  /**
   * Refresh access token using refresh token
   * @returns {Promise} - Promise with new access token
   */
  refreshToken: async () => {
    try {
      const refreshToken = localStorage.getItem('refresh_token');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const response = await apiClient.post('/api/auth/jwt/refresh/', {
        refresh: refreshToken
      });
      
      const { access } = response.data;
      localStorage.setItem('access_token', access);
      
      return access;
    } catch (error) {
      authService.logout();
      throw error;
    }
  },
};

export default authService;