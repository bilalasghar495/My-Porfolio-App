import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardComponent, BadgeComponent, ButtonComponent } from '@app/shared/ui';

@Component({
  selector: 'app-template-card',
  imports: [CommonModule, RouterLink, CardComponent, BadgeComponent, ButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './template-card.component.html',
  styleUrls: ['./template-card.component.scss']
})
export class TemplateCardComponent {
  @Input({ required: true }) template!: {
    id: string;
    slug: string;
    name: string;
    type: string;
    description: string;
    price: string;
    tags: string[];
  };
}
