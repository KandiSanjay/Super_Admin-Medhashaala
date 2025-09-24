import { entityService } from './services';

// Export entity services to maintain compatibility with existing code
export const Tenant = entityService.Tenant;
export const AuditLog = entityService.AuditLog;
export const DLTRegistration = entityService.DLTRegistration;
export const Ticket = entityService.Ticket;

// These might not have direct replacements in our backend yet
// but we'll provide empty objects to prevent errors
export const Invitation = {};
export const AIQuiz = {};
export const AIQuizCampaign = {};

// Auth service
export const User = entityService.User;