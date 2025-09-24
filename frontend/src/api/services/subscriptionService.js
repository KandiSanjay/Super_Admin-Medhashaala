import apiClient from '../apiClient';

const subscriptionService = {
  /**
   * Get all subscriptions
   * @returns {Promise} - Promise with subscriptions data
   */
  getAllSubscriptions: async () => {
    try {
      const response = await apiClient.get('/api/subscriptions/');
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Get subscription by ID
   * @param {string} id - Subscription ID
   * @returns {Promise} - Promise with subscription data
   */
  getSubscriptionById: async (id) => {
    try {
      const response = await apiClient.get(`/api/subscriptions/${id}/`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Create a new subscription
   * @param {Object} subscriptionData - Subscription data
   * @returns {Promise} - Promise with created subscription
   */
  createSubscription: async (subscriptionData) => {
    try {
      const response = await apiClient.post('/api/subscriptions/', subscriptionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Update a subscription
   * @param {string} id - Subscription ID
   * @param {Object} subscriptionData - Updated subscription data
   * @returns {Promise} - Promise with updated subscription
   */
  updateSubscription: async (id, subscriptionData) => {
    try {
      const response = await apiClient.put(`/api/subscriptions/${id}/`, subscriptionData);
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  /**
   * Delete a subscription
   * @param {string} id - Subscription ID
   * @returns {Promise} - Promise with deletion result
   */
  deleteSubscription: async (id) => {
    try {
      const response = await apiClient.delete(`/api/subscriptions/${id}/`);
      return response.data;
    } catch (error) {
      throw error;
    }
  },
};

export default subscriptionService;