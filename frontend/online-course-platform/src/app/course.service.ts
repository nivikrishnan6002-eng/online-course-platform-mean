
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Course } from './course.model';

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private http = inject(HttpClient);

  // Angular proxy forwards requests to localhost:5000
  private url = '/api/courses';

  getCourses(): Observable<Course[]> {
    return this.http.get<Course[]>(this.url);
  }

  createCourse(course: Course): Observable<Course> {
    return this.http.post<Course>(this.url, course);
  }

  updateCourse(id: string, course: Course): Observable<Course> {
    return this.http.put<Course>(`${this.url}/${id}`, course);
  }

  deleteCourse(id: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }
}
