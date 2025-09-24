import Layout from "./Layout.jsx";
import Dashboard from "./Dashboard.jsx";
import Schools from "./Schools.jsx";
import CreateSchool from "./CreateSchool.jsx";
import Integrations from "./Integrations.jsx";
import Compliance from "./Compliance.jsx";
import AuditLogs from "./AuditLogs.jsx";
import DLTRegistrations from "./DLTRegistrations.jsx";
import Complaints from "./Complaints.jsx";
import SchoolDetails from "./SchoolDetails.jsx";
import IntegrationConfig from "./IntegrationConfig.jsx";
import Login from "./Login.jsx";
import Register from "./Register.jsx";
import ApiTestPage from "./ApiTestPage.jsx";
import ProtectedRoute from "../components/ProtectedRoute";
import { BrowserRouter as Router, Route, Routes, useLocation, Navigate } from 'react-router-dom';

const PAGES = {
    Dashboard: Dashboard,
    Schools: Schools,
    CreateSchool: CreateSchool,
    Integrations: Integrations,
    Compliance: Compliance,
    AuditLogs: AuditLogs,
    DLTRegistrations: DLTRegistrations,
    Complaints: Complaints,
    SchoolDetails: SchoolDetails,
    IntegrationConfig: IntegrationConfig,
    ApiTest: ApiTestPage,
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    // Render Layout only for protected routes
    const renderWithLayout = (element) => (
        <ProtectedRoute>
            <Layout currentPageName={currentPage}>
                {element}
            </Layout>
        </ProtectedRoute>
    );
    
    return (
        <Routes>            
            {/* Public routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            {/* Protected routes */}
            <Route path="/" element={renderWithLayout(<Dashboard />)} />
            <Route path="/Dashboard" element={renderWithLayout(<Dashboard />)} />
            <Route path="/Schools" element={renderWithLayout(<Schools />)} />
            <Route path="/CreateSchool" element={renderWithLayout(<CreateSchool />)} />
            <Route path="/Integrations" element={renderWithLayout(<Integrations />)} />
            <Route path="/Compliance" element={renderWithLayout(<Compliance />)} />
            <Route path="/AuditLogs" element={renderWithLayout(<AuditLogs />)} />
            <Route path="/DLTRegistrations" element={renderWithLayout(<DLTRegistrations />)} />
            <Route path="/Complaints" element={renderWithLayout(<Complaints />)} />
            <Route path="/SchoolDetails" element={renderWithLayout(<SchoolDetails />)} />
            <Route path="/IntegrationConfig" element={renderWithLayout(<IntegrationConfig />)} />
            <Route path="/ApiTest" element={renderWithLayout(<ApiTestPage />)} />
            
            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}