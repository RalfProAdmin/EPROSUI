export interface UserRegistrationDto {
  // User Table Info
  fullName: string;
  email: string;
  password: string;

  // Profile Table Info
  currentRole: string;
  totalExperience: number; // Decimal in C# maps to number in TS
  summary: string;
  keySkills: string;
  resumeFile: File; // The binary file for upload

  // Additional Recommended Fields for EPROS CAREERHUB
  phoneNumber?: string;
  location?: string;
  highestQualification?: string;
  expectedLpa?: number;
  noticePeriod?: string;
}