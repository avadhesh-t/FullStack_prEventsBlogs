import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface WhyUsReason {
  id: number;
  title: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-whyus',
  imports: [CommonModule, RouterLink],
  templateUrl: './whyus.html',
  styleUrl: './whyus.css',
})
export class Whyus {
  // Page data
  pageTitle = 'Why Choose Optimistic PR & Events?';
  
  pageIntro = 'At Optimistic PR & Events, we believe in the power of ideas, experiences, and communication that inspire action. As a full-service PR and event management agency, we bring innovation, strategy, and excellence together to create impactful brand stories and memorable experiences.';

  // Why Us Reasons with icons
  reasons: WhyUsReason[] = [
    {
      id: 1,
      title: 'Creative Approach',
      description: 'At Optimistic, creativity meets strategy. We develop innovative concepts that emotionally connect brands with their audiences and leave a lasting impression.',
      icon: 'fa-lightbulb'
    },
    {
      id: 2,
      title: 'Experienced Team',
      description: 'Our team of PR specialists and event professionals brings years of industry expertise, ensuring every campaign and event is executed with precision and flair.',
      icon: 'fa-users'
    },
    {
      id: 3,
      title: 'Result-Oriented',
      description: 'We measure success in impact — increased visibility, meaningful engagement, and tangible ROI. Every initiative is designed to deliver real, measurable outcomes.',
      icon: 'fa-chart-line'
    },
    {
      id: 4,
      title: 'End-to-End Solutions',
      description: 'From concept development to flawless execution, we handle every aspect of PR campaigns and event management with attention to detail and commitment to excellence.',
      icon: 'fa-tasks'
    },
    {
      id: 5,
      title: 'Client-Centric',
      description: 'Every brand is unique — and so are our strategies. We tailor our services to reflect each client\'s goals, identity, and audience, ensuring truly personalized results.',
      icon: 'fa-handshake'
    }
  ];

  // CTA Section data
  ctaHeading = 'What We Deliver';
  ctaDescription = 'At Optimistic PR & Events, we don\'t just manage campaigns or organize events — we craft powerful moments and stories that elevate brands and inspire audiences.';
  ctaButtonText = 'Partner With Us Today';
  ctaButtonLink = '/contact';

  constructor() {}
}
