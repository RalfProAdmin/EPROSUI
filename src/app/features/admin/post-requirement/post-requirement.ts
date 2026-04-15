import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth';
import { JobPostingService } from '../../../core/services/job-posting.service';
import { JobPosting } from '../../../core/models/job-posting.model';

@Component({
  selector: 'app-post-requirement',
  standalone: false,
  templateUrl: './post-requirement.html',
  styleUrls: ['./post-requirement.css']
})
export class PostRequirement implements OnInit {
  // UI-bound form object
  jobForm = {
    jobTitle: '',
    department: 'Engineering',
    employmentType: 'Full-time',
    salaryRange: '',
    vacancies: 1,
    education: '',
    minExp: 0,
    maxExp: 0,
    locations: [] as string[],
    skills: [] as string[],
    description: ''
  };

  locationInput = '';
  skillInput = '';
  showLocSuggestions = false;
  isSubmitting = false;
  errorMessage = '';

  // Mock Data for suggestions
  allCities = ['Hyderabad', 'Bangalore', 'Chennai', 'Pune', 'Mumbai', 'Delhi', 'Noida', 'Gurgaon', 'Remote', 'Hybrid'];
  
  quillModules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      [{ 'header': [1, 2, 3, false] }],
      ['clean']
    ]
  };

  constructor(
    private router: Router,
    private authService: Auth,
    private jobPostingService: JobPostingService
  ) {}

  ngOnInit() {}

  // --- Location Logic ---
  get filteredLocSuggestions() {
    const query = this.locationInput.toLowerCase();
    if (!query) return [];
    return this.allCities.filter(c => 
      c.toLowerCase().includes(query) && !this.jobForm.locations.includes(c)
    );
  }

  addLocation() {
    const val = this.locationInput.trim();
    if (val && !this.jobForm.locations.includes(val)) {
      this.jobForm.locations.push(val);
      this.locationInput = '';
      this.showLocSuggestions = false;
    }
  }

  selectLocation(city: string) {
    if (!this.jobForm.locations.includes(city)) {
      this.jobForm.locations.push(city);
    }
    this.locationInput = '';
    this.showLocSuggestions = false;
  }

  removeLocation(i: number) { 
    this.jobForm.locations.splice(i, 1); 
  }

  // --- Skills Logic ---
  addSkill() {
    const val = this.skillInput.trim();
    if (val && !this.jobForm.skills.includes(val)) {
      this.jobForm.skills.push(val);
      this.skillInput = '';
    }
  }

  removeSkill(i: number) { 
    this.jobForm.skills.splice(i, 1); 
  }

  @HostListener('document:click', ['$event'])
  clickOutside(event: any) {
    if (!event.target.closest('.relative')) {
      this.showLocSuggestions = false;
    }
  }

  goBack() { 
    this.router.navigate(['/admin/dashboard']); 
  }

  // --- Submission Logic ---
  saveAndPublish() {
    this.errorMessage = '';

    if (!this.validateForm()) {
      this.errorMessage = 'Please fill in all required fields and add at least one location.';
      return;
    }

    // MAPPING: Convert jobForm (UI) to JobPosting (Interface/API)
    const payload: JobPosting = {
      postedByUserId: this.authService.getUserId(),
      title: this.jobForm.jobTitle,                      // Fix: jobTitle -> title
      department: this.jobForm.department,
      descriptionHtml: this.jobForm.description,        // Fix: description -> descriptionHtml
      minExperiences: this.jobForm.minExp,              // Fix: minExp -> minExperiences
      maxExperiences: this.jobForm.maxExp,              // Fix: maxExp -> maxExperiences
      salaryRange: this.jobForm.salaryRange,
      isActive: true,
      // Note: If your JobPosting interface doesn't have these yet, 
      // you must add them to the interface definition first!
      // education: this.jobForm.education,
      // employmentType: this.jobForm.employmentType,
    };

    this.isSubmitting = true;

    this.jobPostingService.createJobPosting(payload).subscribe({
      next: (res) => {
        this.isSubmitting = false;
        // Optional: show success toast here
        setTimeout(() => this.goBack(), 1500);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.errorMessage = err?.error?.message || 'Error creating job posting. Please try again.';
        console.error('Error:', err);
      }
    });
  }

  private validateForm(): boolean {
    return (
      this.jobForm.jobTitle.trim() !== '' &&
      this.jobForm.department.trim() !== '' &&
      this.jobForm.locations.length > 0 &&
      this.jobForm.description.trim() !== '' &&
      this.jobForm.minExp >= 0 &&
      this.jobForm.maxExp >= this.jobForm.minExp
    );
  }
}