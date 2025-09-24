import apiClient from '../apiClient';

const entityService = {
  /**
   * Tenant (School) related operations
   */
  Tenant: {
    /**
     * Get all tenants/schools
     * @returns {Promise} - Promise with tenants data
     */
    getAll: async () => {
      try {
        const response = await apiClient.get('/api/schools/');
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Get tenant/school by ID
     * @param {string} id - Tenant/School ID
     * @returns {Promise} - Promise with tenant data
     */
    getById: async (id) => {
      try {
        const response = await apiClient.get(`/api/schools/${id}/`);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Create a new tenant/school
     * @param {Object} data - Tenant/School data
     * @returns {Promise} - Promise with created tenant data
     */
    create: async (data) => {
      try {
        const response = await apiClient.post('/api/schools/', data);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Update a tenant/school
     * @param {string} id - Tenant/School ID
     * @param {Object} data - Updated tenant/school data
     * @returns {Promise} - Promise with updated tenant data
     */
    update: async (id, data) => {
      try {
        const response = await apiClient.put(`/api/schools/${id}/`, data);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Delete a tenant/school
     * @param {string} id - Tenant/School ID
     * @returns {Promise} - Promise with deletion result
     */
    delete: async (id) => {
      try {
        const response = await apiClient.delete(`/api/schools/${id}/`);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  },

  /**
   * AuditLog related operations
   */
  AuditLog: {
    /**
     * Get all audit logs
     * @returns {Promise} - Promise with audit logs data
     */
    getAll: async () => {
      try {
        const response = await apiClient.get('/api/audit-logs/');
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Get audit logs for a specific tenant/school
     * @param {string} tenantId - Tenant/School ID
     * @returns {Promise} - Promise with tenant audit logs data
     */
    getByTenant: async (tenantId) => {
      try {
        const response = await apiClient.get(`/api/audit-logs/?tenant=${tenantId}`);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  },

  /**
   * DLTRegistration related operations
   */
  DLTRegistration: {
    /**
     * Get all DLT registrations
     * @returns {Promise} - Promise with DLT registrations data
     */
    getAll: async () => {
      try {
        const response = await apiClient.get('/api/dlt-registrations/');
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Get DLT registration by ID
     * @param {string} id - DLT registration ID
     * @returns {Promise} - Promise with DLT registration data
     */
    getById: async (id) => {
      try {
        const response = await apiClient.get(`/api/dlt-registrations/${id}/`);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Create a new DLT registration
     * @param {Object} data - DLT registration data
     * @returns {Promise} - Promise with created DLT registration data
     */
    create: async (data) => {
      try {
        const response = await apiClient.post('/api/dlt-registrations/', data);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  },

  /**
   * Ticket related operations
   */
  Ticket: {
    /**
     * Get all tickets
     * @returns {Promise} - Promise with tickets data
     */
    getAll: async () => {
      try {
        const response = await apiClient.get('/api/tickets/');
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Get ticket by ID
     * @param {string} id - Ticket ID
     * @returns {Promise} - Promise with ticket data
     */
    getById: async (id) => {
      try {
        const response = await apiClient.get(`/api/tickets/${id}/`);
        return response.data;
      } catch (error) {
        throw error;
      }
    },

    /**
     * Create a new ticket
     * @param {Object} data - Ticket data
     * @returns {Promise} - Promise with created ticket data
     */
    create: async (data) => {
      try {
        const response = await apiClient.post('/api/tickets/', data);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  },

  /**
   * User related operations (replacing base44.auth)
   */
  User: {
    /**
     * Get current user profile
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
     * Update user profile
     * @param {Object} data - Updated user data
     * @returns {Promise} - Promise with updated user data
     */
    updateProfile: async (data) => {
      try {
        const response = await apiClient.patch('/api/auth/users/me/', data);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  }
};

export default entityService;