import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../../shared/ui';

/**
 * TestimonialsSectionComponent
 * 
 * Displays user testimonials and social proof.
 * Each testimonial includes avatar, name, role, and feedback.
 * Uses CardComponent for consistent presentation.
 */
@Component({
  selector: 'app-testimonials-section',
  standalone: true,
  imports: [CommonModule, CardComponent],
  template: `
    <section class="px-4 py-16 md:py-20 bg-[var(--color-surface)]">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-[var(--color-text-primary)] mb-4">
            What Our Users Say
          </h2>
          <p class="text-lg text-[var(--color-text-secondary)] max-w-2xl mx-auto">
            Trusted by thousands of developers and teams worldwide
          </p>
        </div>
        
        <!-- Testimonials Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          @for (testimonial of testimonials; track testimonial.id) {
            <app-card>
              <!-- User Info -->
              <div class="flex items-center gap-4 mb-4">
                <!-- Avatar Placeholder -->
                <div class="w-12 h-12 rounded-full bg-[var(--color-primary)] flex items-center justify-center flex-shrink-0">
                  <span class="text-lg font-semibold text-[var(--color-text-primary)]">
                    {{ testimonial.initials }}
                  </span>
                </div>
                
                <div>
                  <!-- User Name -->
                  <h4 class="font-semibold text-[var(--color-text-primary)]">
                    {{ testimonial.name }}
                  </h4>
                  
                  <!-- User Role -->
                  <p class="text-sm text-[var(--color-text-secondary)]">
                    {{ testimonial.role }}
                  </p>
                </div>
              </div>
              
              <!-- Feedback Text -->
              <p class="text-[var(--color-text-secondary)] leading-relaxed">
                "{{ testimonial.feedback }}"
              </p>
            </app-card>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TestimonialsSectionComponent {
  // Static mock data for testimonials
  protected readonly testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      initials: 'SJ',
      role: 'Frontend Developer',
      feedback: 'This platform has completely transformed how I build web applications. The developer experience is unmatched.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      initials: 'MC',
      role: 'Tech Lead',
      feedback: 'Our team productivity has increased significantly. The tooling and documentation are excellent.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      initials: 'ER',
      role: 'Product Designer',
      feedback: 'Beautiful UI components that work seamlessly together. It makes creating great experiences effortless.'
    },
    {
      id: 4,
      name: 'David Park',
      initials: 'DP',
      role: 'Startup Founder',
      feedback: 'We launched our MVP in record time. The modern stack and best practices helped us move fast.'
    },
    {
      id: 5,
      name: 'Lisa Anderson',
      initials: 'LA',
      role: 'Full Stack Engineer',
      feedback: 'The performance optimizations out of the box are incredible. Our users love the fast loading times.'
    },
    {
      id: 6,
      name: 'James Wilson',
      initials: 'JW',
      role: 'Engineering Manager',
      feedback: 'Easy to onboard new developers. The code quality and patterns are consistent throughout.'
    }
  ];
}
