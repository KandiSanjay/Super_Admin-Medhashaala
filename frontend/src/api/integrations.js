import { integrationService } from './services';

// Export integration services to maintain compatibility with existing code
export const Core = integrationService.Core;

export const InvokeLLM = integrationService.Core.InvokeLLM;
export const SendEmail = integrationService.Core.SendEmail;
export const UploadFile = integrationService.Core.UploadFile;
export const GenerateImage = integrationService.Core.GenerateImage;
export const ExtractDataFromUploadedFile = integrationService.Core.ExtractDataFromUploadedFile;
export const CreateFileSignedUrl = integrationService.Core.CreateFileSignedUrl;
export const UploadPrivateFile = integrationService.Core.UploadPrivateFile;






