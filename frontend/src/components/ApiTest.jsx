import { useState, useEffect } from 'react';
import apiClient from '../api/apiClient';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Component to test API connectivity between frontend and backend
 */
const ApiTest = () => {
  const [apiStatus, setApiStatus] = useState('Not tested');
  const [apiResponse, setApiResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const testApiConnection = async () => {
    setLoading(true);
    setError(null);
    setApiStatus('Testing...');
    
    try {
      // Test API schema endpoint which should be accessible without authentication
      const response = await apiClient.get('/api/schema/');
      setApiResponse(response.data);
      setApiStatus('Connected');
    } catch (err) {
      setError(err.message || 'Failed to connect to API');
      setApiStatus('Failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="w-full max-w-3xl mx-auto mt-8">
      <CardHeader>
        <CardTitle>API Connectivity Test</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span>API Status:</span>
            <span className={`font-semibold ${apiStatus === 'Connected' ? 'text-green-500' : apiStatus === 'Failed' ? 'text-red-500' : 'text-yellow-500'}`}>
              {apiStatus}
            </span>
          </div>
          
          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-md">
              <p className="font-semibold">Error:</p>
              <p>{error}</p>
            </div>
          )}
          
          {apiResponse && (
            <div className="p-4 bg-gray-50 rounded-md">
              <p className="font-semibold">API Response:</p>
              <pre className="mt-2 text-xs overflow-auto p-2 bg-gray-100 rounded">
                {JSON.stringify(apiResponse, null, 2)}
              </pre>
            </div>
          )}
          
          <Button 
            onClick={testApiConnection} 
            disabled={loading}
            className="w-full"
          >
            {loading ? 'Testing...' : 'Test API Connection'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default ApiTest;