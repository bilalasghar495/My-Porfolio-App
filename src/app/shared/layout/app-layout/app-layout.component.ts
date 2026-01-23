import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';
import { FooterComponent } from '../footer/footer.component';

/**
 * AppLayoutComponent
 * 
 * Main application shell that provides the overall page structure.
 * This component acts as the root layout for the entire application.
 * 
 * Structure:
 * - Navbar at the top (fixed position)
 * - Main content area with router outlet (grows to fill space)
 * - Footer at the bottom (pushed to bottom)
 * 
 * Layout behavior:
 * - Uses flexbox to create a sticky footer layout
 * - Content area expands to fill available vertical space
 * - Responsive design with consistent max-width
 * 
 * Usage:
 * This component should be used as the root layout in app.component.html:
 * <app-layout />
 * 
 * The router outlet will render routed page components in the main content area.
 */
@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    NavbarComponent,
    FooterComponent
  ],
  templateUrl: './app-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppLayoutComponent {}
