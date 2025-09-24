import apiClient from '../apiClient';

const integrationService = {
  /**
   * Core integration operations
   */
  Core: {
    /**
     * Upload a file to the server
     * @param {File} file - The file to upload
     * @param {Object} metadata - Additional metadata for the file
     * @returns {Promise} - Promise with upload result
     */
    UploadFile: async (file, metadata = {}) => {
      try {
        const formData = new FormData();
        formData.append('file', file);
        
        // Add any metadata as additional form fields
        Object.keys(metadata).forEach(key => {
          formData.append(key, metadata[key]);
        });
        
        const response = await apiClient.post('/api/files/upload/', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });
        
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Extract data from an uploaded file
     * @param {string} fileId - ID of the uploaded file
     * @param {Object} options - Extraction options
     * @returns {Promise} - Promise with extracted data
     */
    ExtractDataFromUploadedFile: async (fileId, options = {}) => {
      try {
        const response = await apiClient.post('/api/files/extract-data/', {
          file_id: fileId,
          ...options,
        });
        
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Send an email
     * @param {Object} emailData - Email data including recipients, subject, body
     * @returns {Promise} - Promise with send result
     */
    SendEmail: async (emailData) => {
      try {
        const response = await apiClient.post('/api/communications/email/', emailData);
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Generate an image using AI
     * @param {Object} imageData - Image generation parameters
     * @returns {Promise} - Promise with generated image data
     */
    GenerateImage: async (imageData) => {
      try {
        const response = await apiClient.post('/api/ai/generate-image/', imageData);
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Create a signed URL for file upload
     * @param {Object} fileInfo - Information about the file to be uploaded
     * @returns {Promise} - Promise with signed URL data
     */
    CreateFileSignedUrl: async (fileInfo) => {
      try {
        const response = await apiClient.post('/api/files/signed-url/', fileInfo);
        return response.data;
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Upload a private file using a signed URL
     * @param {string} signedUrl - The signed URL for upload
     * @param {File} file - The file to upload
     * @returns {Promise} - Promise with upload result
     */
    UploadPrivateFile: async (signedUrl, file) => {
      try {
        // For signed URL uploads, we need to use fetch directly instead of axios
        // as we need to PUT to the external URL without our usual headers
        const response = await fetch(signedUrl, {
          method: 'PUT',
          body: file,
          headers: {
            'Content-Type': file.type,
          },
        });
        
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.statusText}`);
        }
        
        return { success: true, url: signedUrl.split('?')[0] };
      } catch (error) {
        throw error;
      }
    },
    
    /**
     * Invoke an LLM (Language Learning Model) for AI processing
     * @param {Object} promptData - Prompt and parameters for the LLM
     * @returns {Promise} - Promise with LLM response
     */
    InvokeLLM: async (promptData) => {
      try {
        const response = await apiClient.post('/api/ai/invoke-llm/', promptData);
        return response.data;
      } catch (error) {
        throw error;
      }
    }
  }
};

export default integrationService;