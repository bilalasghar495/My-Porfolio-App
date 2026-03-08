import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClientRequestSectionComponent } from '../home/sections/client-request-section/client-request-section.component';
import { ScrollRevealDirective } from '@app/shared/directives';

/**
 * Project Request Page
 * 
 * Dedicated page for clients to submit project requests.
 */
@Component({
  selector: 'app-project-request-page',
  standalone: true,
  imports: [CommonModule, ClientRequestSectionComponent, ScrollRevealDirective],
  templateUrl: './project-request.page.html',
  styleUrls: ['./project-request.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProjectRequestPage {}
