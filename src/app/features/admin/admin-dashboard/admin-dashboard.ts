  import { Component, OnInit } from '@angular/core';
  import { Router } from '@angular/router';
  import { JobPostingService } from '../../../core/services/job-posting.service';
  import { JobPostingResponse } from '../../../core/models/job-posting.model';

  @Component({
    selector: 'app-admin-dashboard',
    standalone: false,
    templateUrl: './admin-dashboard.html',
    styleUrls: ['./admin-dashboard.css']
  })
  export class AdminDashboard implements OnInit {
    jobPostings: JobPostingResponse[] = [];
    expandedJobId: number | null = null;
    isLoading = true;

    constructor(private jobPostingService: JobPostingService,
                private router: Router
    ) {}

    ngOnInit() {
      this.loadJobPostings();
    }

    loadJobPostings() {
      this.isLoading = true;
      this.jobPostingService.getActiveJobPostings().subscribe({
        next: (data) => {
          this.jobPostings = data;
          this.isLoading = false;
        },
        error: () => this.isLoading = false
      });
    }

    toggleJob(id: number) {
      this.expandedJobId = this.expandedJobId === id ? null : id;
    }

  // ... inside your class

  navigateToPostJob() {
    this.router.navigate(['/admin/post-requirement']);
  }
    deleteJobPosting(id: number) {
      if (confirm('Are you sure you want to delete this requirement?')) {
        this.jobPostingService.deleteJobPosting(id).subscribe(() => this.loadJobPostings());
      }
    }

    
  }