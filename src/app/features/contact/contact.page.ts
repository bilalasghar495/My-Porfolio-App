import { Component, signal, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-contact-page',
  imports: [CommonModule, FormsModule, ScrollRevealDirective],
  templateUrl: './contact.page.html',
  styleUrls: ['./contact.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ContactPage {
  formData = {
    name: '',
    email: '',
    subject: '',
    budget: '',
    message: ''
  };

  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitMessage = signal('');

  contactInfo = [
    {
      id: 1,
      title: 'Email',
      value: 'hello@angulardev.com'
    },
    {
      id: 2,
      title: 'Phone',
      value: '+1 (555) 123-4567'
    },
    {
      id: 3,
      title: 'Location',
      value: 'San Francisco, CA'
    }
  ];

  socialLinks = [
    { id: 1, name: 'LinkedIn', url: 'https://www.fiverr.com/your-profile' },
    { id: 2, name: 'Github', url: 'https://www.fiverr.com/your-profile' },
    { id: 3, name: 'Fiverr', url: 'https://www.fiverr.com/your-profile' },
    { id: 4, name: 'Upwork', url: 'https://www.upwork.com/freelancers/your-profile' },
  ];

  onSubmit(event: Event) {
    event.preventDefault();
    
    if (!this.formData.name || !this.formData.email || !this.formData.subject || !this.formData.message) {
      this.submitMessage.set('Please fill in all required fields');
      this.submitSuccess.set(false);
      return;
    }

    this.isSubmitting.set(true);
    this.submitMessage.set('');

    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitSuccess.set(true);
      this.submitMessage.set('✓ Message sent successfully! I\'ll get back to you soon.');
      
      this.formData = {
        name: '',
        email: '',
        subject: '',
        budget: '',
        message: ''
      };

      setTimeout(() => {
        this.submitMessage.set('');
      }, 5000);
    }, 2000);
  }
}
