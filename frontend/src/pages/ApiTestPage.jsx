import ApiTest from '../components/ApiTest';

const ApiTestPage = () => {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6 text-center">API Connection Test</h1>
      <ApiTest />
    </div>
  );
};

export default ApiTestPage;