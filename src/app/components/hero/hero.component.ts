import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss'
})
export class HeroComponent {
  env = environment;

  isTourOpen = false;
  currentTourIndex = 0;
  tourImages = [
    'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1200&q=80',
    'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1200&q=80',
    'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80',
    'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=1200&q=80'
  ];

  openTour() {
    this.isTourOpen = true;
    this.currentTourIndex = 0;
    document.body.style.overflow = 'hidden';
  }

  closeTour() {
    this.isTourOpen = false;
    document.body.style.overflow = 'auto';
  }

  nextImage(event: Event) {
    event.stopPropagation();
    this.currentTourIndex = (this.currentTourIndex + 1) % this.tourImages.length;
  }

  prevImage(event: Event) {
    event.stopPropagation();
    this.currentTourIndex = (this.currentTourIndex - 1 + this.tourImages.length) % this.tourImages.length;
  }
}
