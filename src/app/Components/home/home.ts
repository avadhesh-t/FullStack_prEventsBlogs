import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home implements OnInit, OnDestroy {

  // Autoplay / accessibility controls
  autoplayDelay = 5000; // ms
  private _autoplayTimer: any = null;
  isPaused = false;
  private _keydownListener = (e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      this.prev();
      this.resetAutoplay();
    } else if (e.key === 'ArrowRight') {
      this.next();
      this.resetAutoplay();
    }
  };


  activeIndex = 0;

  slides = [
    {
      image:
        'https://images.unsplash.com/photo-1505925456534-7f1f7b7ee4b9?auto=format&fit=crop&w=1200&q=80',
      caption: 'Corporate Launches & Brand Activations',
      alt: 'Corporate event',
    },
    {
      image:
        'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?auto=format&fit=crop&w=1200&q=80',
      caption: 'Strategic PR & Media Relations',
      alt: 'PR team working',
    },
    {
      image:
        'https://images.unsplash.com/photo-1493164549475-1487b1b4d6e6?auto=format&fit=crop&w=1200&q=80',
      caption: 'Creative Campaigns & Digital Strategy',
      alt: 'Creative strategy',
    },
    {
      image:
        'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80',
      caption: 'Gala Events & Exclusive Experiences',
      alt: 'Gala event',
    },
  ];

  cards = [
    {
      icon: 'fa-microphone-alt',
      title: 'Press Conferences & Media Relations',
      text: 'High-impact media relations and press events.',
    },
    {
      icon: 'fa-glass-cheers',
      title: 'Corporate Events & Galas',
      text: 'Immersive corporate and luxury events.',
    },
    {
      icon: 'fa-bullseye',
      title: 'Brand Strategy & Digital Marketing',
      text: 'ROI-driven marketing strategies.',
    },
    {
      icon: 'fa-magic',
      title: 'Creative PR Campaigns',
      text: 'Story-driven innovative campaigns.',
    },
  ];

  testimonials = [
    {
      quote: 'Optimistic PR transformed our launch event into a viral sensation.',
      author: 'TechVision CEO',
    },
    {
      quote: 'Their PR strategies boosted our media mentions by 300%.',
      author: 'BrightFuture Marketing Director',
    },
  ];

  next() {
    this.activeIndex = (this.activeIndex + 1) % this.slides.length;
  }

  prev() {
    this.activeIndex =
      (this.activeIndex - 1 + this.slides.length) % this.slides.length;
  }

  goTo(index: number) {
    this.activeIndex = index;
  }

  // Start autoplay respecting reduced-motion preference
  startAutoplay() {
    try {
      const prefersReduced = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) return;
    } catch (e) {
      // ignore
    }

    if (this._autoplayTimer) return;
    this._autoplayTimer = setInterval(() => this.next(), this.autoplayDelay);
  }

  stopAutoplay() {
    if (this._autoplayTimer) {
      clearInterval(this._autoplayTimer);
      this._autoplayTimer = null;
    }
  }

  pauseAutoplay() {
    this.isPaused = true;
    this.stopAutoplay();
  }

  resumeAutoplay() {
    this.isPaused = false;
    this.startAutoplay();
  }

  resetAutoplay() {
    // user interaction should postpone the next autoplay tick
    this.stopAutoplay();
    if (!this.isPaused) this.startAutoplay();
  }

  ngOnInit(): void {
    this.startAutoplay();
    if (typeof window !== 'undefined') window.addEventListener('keydown', this._keydownListener);
  }

  ngOnDestroy(): void {
    this.stopAutoplay();
    if (typeof window !== 'undefined') window.removeEventListener('keydown', this._keydownListener);
  }

}
