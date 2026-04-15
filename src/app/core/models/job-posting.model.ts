export interface JobPosting {
  postedByUserId: number;
  title: string;           // Maps from jobTitle
  department: string;
  descriptionHtml: string; // Maps from description
  minExperiences: number;  // Maps from minExp
  maxExperiences: number;  // Maps from maxExp
  salaryRange: string;
  isActive: boolean;
  // Add these new fields to match the UI
  employmentType?: string;
  vacancies?: number;
  education?: string;
  locations?: string[];
  skills?: string[];
}

export interface JobPostingResponse {
  jobId: number;
  postedByUserId: number;
  postedByFullName: string;
  title: string;
  department: string;
  descriptionHtml: string;
  minExperiences: number;
  maxExperiences: number;
  salaryRange: string;
  isActive: boolean;
  createdAt?: string;
  updatedAt?: string;
}
