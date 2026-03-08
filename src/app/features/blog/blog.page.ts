import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScrollRevealDirective } from '@app/shared/directives';

@Component({
  selector: 'app-blog-page',
  imports: [CommonModule, ScrollRevealDirective],
  templateUrl: './blog.page.html',
  styleUrls: ['./blog.page.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class BlogPage {
  blogPosts = [
    {
      id: 1,
      title: 'Getting Started with Angular 17',
      excerpt: 'Learn the fundamentals of Angular 17 and explore the latest features that make development faster and more efficient.',
      author: 'Bilal Asghar',
      date: '2024-01-15',
      category: 'Angular',
      readTime: '5 min read',
      image: 'images/blog-1.jpg'
    },
    {
      id: 2,
      title: 'Mastering RxJS Patterns',
      excerpt: 'Deep dive into reactive programming with RxJS and discover powerful patterns for managing asynchronous data streams.',
      author: 'Bilal Asghar',
      date: '2024-01-10',
      category: 'RxJS',
      readTime: '8 min read',
      image: 'images/blog-2.jpg'
    },
    {
      id: 3,
      title: 'Building Scalable Angular Applications',
      excerpt: 'Best practices for architecting large-scale Angular applications that are maintainable and performant.',
      author: 'Bilal Asghar',
      date: '2024-01-05',
      category: 'Architecture',
      readTime: '12 min read',
      image: 'images/blog-3.jpg'
    },
    {
      id: 4,
      title: 'Tailwind CSS with Angular',
      excerpt: 'How to effectively integrate Tailwind CSS into your Angular projects for rapid UI development.',
      author: 'Bilal Asghar',
      date: '2023-12-28',
      category: 'Styling',
      readTime: '6 min read',
      image: 'images/blog-4.jpg'
    },
    {
      id: 5,
      title: 'State Management with NgRx',
      excerpt: 'A comprehensive guide to implementing state management in Angular applications using NgRx.',
      author: 'Bilal Asghar',
      date: '2023-12-20',
      category: 'State Management',
      readTime: '10 min read',
      image: 'images/blog-5.jpg'
    },
    {
      id: 6,
      title: 'Performance Optimization Tips',
      excerpt: 'Proven strategies to optimize your Angular applications for better performance and user experience.',
      author: 'Bilal Asghar',
      date: '2023-12-15',
      category: 'Performance',
      readTime: '7 min read',
      image: 'images/blog-6.jpg'
    }
  ];
}
