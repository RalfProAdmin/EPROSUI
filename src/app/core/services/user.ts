import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserRegistrationDto } from '../models/user-registration.model';

@Injectable({
  providedIn: 'root',
})
export class User {
  private apiUrl = 'https://localhost:7095/api/UserProfiles/register-full';

  constructor(private http: HttpClient) { }

  register(userData: UserRegistrationDto): Observable<any> {
    const formData = new FormData();

    // Loop through keys to append everything to FormData
    Object.keys(userData).forEach(key => {
      const value = (userData as any)[key];
      if (value !== null && value !== undefined) {
        // Special handling for the file name if needed
        if (key === 'resumeFile') {
          formData.append('ResumeFile', value, value.name);
        } else {
          // .NET [FromForm] is usually case-insensitive, but 
          // PascalCase helps match the C# DTO exactly.
          const capitalizedKey = key.charAt(0).toUpperCase() + key.slice(1);
          formData.append(capitalizedKey, value);
        }
      }
    });

    return this.http.post(this.apiUrl, formData);
  }
}
