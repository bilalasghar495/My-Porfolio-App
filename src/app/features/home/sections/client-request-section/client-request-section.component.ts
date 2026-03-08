import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollRevealDirective } from '@app/shared/directives';

/**
 * Client Project Request Section Component
 * 
 * A clean UI component for collecting project requests from potential clients.
 * This is a UI-only component with no backend integration.
 */
@Component({
  selector: 'app-client-request-section',
  standalone: true,
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  templateUrl: './client-request-section.component.html',
  styleUrls: ['./client-request-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ClientRequestSectionComponent {
  // Form data model
  formData = {
    fullName: '',
    email: '',
    projectType: '',
    projectDescription: '',
    budgetRange: '',
    customAmount: '',
    timeline: ''
  };

  // UI state signals
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitMessage = signal('');
  pricingMode: 'complete' | 'perHour' = 'complete'; // Default to 'complete'

  // Project type options
  projectTypes = [
    'Custom Website',
    'Template Design',
    'Dashboard / Admin Panel',
    'E-commerce Website',
    'Figma to HTML',
    'Portfolio Website',
    'Business Website',
    'Landing Page',
    'Other'
  ];

  // Budget range options
  budgetRanges = [
    '$100 – $300',
    '$300 – $800',
    '$800 – $1500',
    '$1500+'
  ];

  // Timeline options
  timelines = [
    'ASAP',
    '1–2 Weeks',
    '2–4 Weeks',
    'Flexible'
  ];

  // Feature cards for "What I Can Build" section
  // Business-focused systems and applications
  features = [
    { id: 1, title: 'Shopify Inventory Management', icon: 'fa-solid fa-warehouse' },
    { id: 2, title: 'POS System', icon: 'fa-solid fa-cash-register' },
    { id: 3, title: 'School Management System', icon: 'fa-solid fa-graduation-cap' },
    { id: 4, title: 'Hospital Management System', icon: 'fa-solid fa-hospital' },
    { id: 5, title: 'E-commerce Platform', icon: 'fa-solid fa-shopping-cart' },
    { id: 6, title: 'CRM System', icon: 'fa-solid fa-users' },
    { id: 7, title: 'ERP System', icon: 'fa-solid fa-building' },
    { id: 8, title: 'Restaurant Management', icon: 'fa-solid fa-utensils' },
    { id: 9, title: 'Hotel Booking System', icon: 'fa-solid fa-hotel' },
    { id: 10, title: 'Admin Dashboard', icon: 'fa-solid fa-chart-line' },
    { id: 11, title: 'HR Management System', icon: 'fa-solid fa-user-tie' },
    { id: 12, title: 'Project Management Tool', icon: 'fa-solid fa-tasks' }
  ];

  /**
   * Handle form submission
   * Note: This is UI-only. Backend integration can be added later.
   */
  onSubmit(event: Event): void {
    event.preventDefault();

    // Basic validation
    if (!this.formData.fullName || !this.formData.email || !this.formData.projectType || !this.formData.projectDescription) {
      this.submitMessage.set('Please fill in all required fields');
      this.submitSuccess.set(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.formData.email)) {
      this.submitMessage.set('Please enter a valid email address');
      this.submitSuccess.set(false);
      return;
    }

    this.isSubmitting.set(true);
    this.submitMessage.set('');

    // Simulate form submission (replace with actual API call later)
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.submitMessage.set('✓ Project request sent successfully! I\'ll get back to you soon.');

      // Reset form
      this.formData = {
        fullName: '',
        email: '',
        projectType: '',
        projectDescription: '',
        budgetRange: '',
        customAmount: '',
        timeline: ''
      };
      this.pricingMode = 'complete';

      // Clear success message after 5 seconds
      setTimeout(() => {
        this.submitMessage.set('');
      }, 5000);
    }, 1500);
  }
}
