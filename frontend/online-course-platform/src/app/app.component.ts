import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Course } from './course.model';
import { CourseService } from './course.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  private service = inject(CourseService);
  courses: Course[] = [];
  filtered: Course[] = [];
  search = '';
  category = 'All Categories';
  loading = true;
  error = '';
  message = '';
  modalOpen = false;
  editingId = '';
  form: Course = this.emptyCourse();

  categories = ['Development', 'Design', 'Business', 'Data Science', 'Marketing', 'Other'];
  private emptyCourse(): Course {
    return { title: '', instructor: '', category: 'Development', level: 'Beginner', duration: 4, price: 0, students: 0, description: '', status: 'Published' };
  }

  ngOnInit(): void { this.loadCourses(); }

  loadCourses(): void {
    this.loading = true;
    this.service.getCourses().subscribe({
      next: data => { this.courses = data; this.applyFilters(); this.loading = false; },
      error: err => {
        this.error = err.error?.message || 'Unable to load courses. Check the API and MongoDB connection.';
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    const term = this.search.toLowerCase().trim();
    this.filtered = this.courses.filter(c =>
      (this.category === 'All Categories' || c.category === this.category) &&
      (!term || c.title.toLowerCase().includes(term) || c.instructor.toLowerCase().includes(term))
    );
  }

  get totalStudents(): number { return this.courses.reduce((sum, c) => sum + Number(c.students || 0), 0); }
  get totalValue(): number { return this.courses.reduce((sum, c) => sum + Number(c.price || 0), 0); }
  get publishedCount(): number { return this.courses.filter(c => c.status === 'Published').length; }

  openAdd(): void { this.editingId = ''; this.form = this.emptyCourse(); this.modalOpen = true; this.message = ''; }
  openEdit(course: Course): void {
    this.editingId = course._id || '';
    this.form = { ...course };
    this.modalOpen = true;
    this.message = '';
  }
  closeModal(): void { this.modalOpen = false; }

  saveCourse(): void {
    if (!this.form.title.trim() || !this.form.instructor.trim() || !this.form.category ||
        this.form.duration < 1 || this.form.price < 0 || this.form.students < 0) {
      this.error = 'Please complete all required fields with valid values.';
      return;
    }
    this.error = '';
    const request = this.editingId
      ? this.service.updateCourse(this.editingId, this.form)
      : this.service.createCourse(this.form);
    request.subscribe({
      next: () => {
        this.modalOpen = false;
        this.message = this.editingId ? 'Course updated successfully.' : 'Course created successfully.';
        this.loadCourses();
      },
      error: err => this.error = err.error?.message || 'Could not save course.'
    });
  }

  deleteCourse(course: Course): void {
    if (!course._id || !confirm(`Delete "${course.title}"?`)) return;
    this.service.deleteCourse(course._id).subscribe({
      next: () => { this.message = 'Course deleted successfully.'; this.loadCourses(); },
      error: err => this.error = err.error?.message || 'Could not delete course.'
    });
  }

  trackById(_index: number, course: Course): string { return course._id || course.title; }
}