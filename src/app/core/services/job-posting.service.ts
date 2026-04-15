import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { JobPosting, JobPostingResponse } from '../models/job-posting.model';

@Injectable({
  providedIn: 'root'
})
export class JobPostingService {
  private apiUrl = 'https://localhost:7095/api/JobPostings';

  constructor(private http: HttpClient) {}

  /**
   * Create a new job posting
   * @param jobPosting The job posting data to create
   * @returns Observable of the created job posting response
   */
  createJobPosting(jobPosting: JobPosting): Observable<JobPostingResponse> {
    console.log('Creating job posting with data:', jobPosting);
    return this.http.post<JobPostingResponse>(this.apiUrl, jobPosting);
  }

  /**
   * Get all job postings
   * @returns Observable of job postings array
   */
  getAllJobPostings(): Observable<JobPostingResponse[]> {
    return this.http.get<JobPostingResponse[]>(this.apiUrl);
  }

  /**
   * Get job posting by ID
   * @param id The job posting ID
   * @returns Observable of job posting response
   */
  getJobPostingById(id: number): Observable<JobPostingResponse> {
    return this.http.get<JobPostingResponse>(`${this.apiUrl}/${id}`);
  }

  /**
   * Update job posting
   * @param id The job posting ID
   * @param jobPosting The updated job posting data
   * @returns Observable of the updated job posting response
   */
  updateJobPosting(id: number, jobPosting: JobPosting): Observable<JobPostingResponse> {
    return this.http.put<JobPostingResponse>(`${this.apiUrl}/${id}`, jobPosting);
  }

  /**
   * Delete job posting
   * @param id The job posting ID
   * @returns Observable of the delete response
   */
  deleteJobPosting(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  /**
   * Get active job postings
   * @returns Observable of active job postings
   */
  getActiveJobPostings(): Observable<JobPostingResponse[]> {
    return this.http.get<JobPostingResponse[]>(`${this.apiUrl}?isActive=true`);
  }
}
