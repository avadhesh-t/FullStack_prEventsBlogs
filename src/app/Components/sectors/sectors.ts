import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Sector {
  id: number;
  title: string;
  description: string;
  emoji: string;
  image: string;
  inquireLink: string;
  caseStudyLink: string;
}

@Component({
  selector: 'app-sectors',
  imports: [CommonModule, RouterLink],
  templateUrl: './sectors.html',
  styleUrl: './sectors.css',
})
export class Sectors {
  // Page data
  pageTitle = 'Sectors We Serve';
  
  pageIntro = 'We recognise that each industry requires a distinct communication strategy. Our expertise lies in delivering tailored Public Relations and Event Management solutions that align with your values and goals.';

  // Sectors array with all details
  sectors: Sector[] = [
    {
      id: 1,
      title: 'Fashion & Beauty',
      description: 'End-to-end PR and event management including product launches, brand activations, and fashion showcases to enhance visibility and credibility.',
      emoji: '👗',
      image: 'https://images.unsplash.com/photo-1521334884684-d80222895322?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 2,
      title: 'Lifestyle',
      description: 'Strategies for exclusive launches and large-scale promotional events that build audience engagement and loyalty.',
      emoji: '🏡',
      image: 'https://images.unsplash.com/photo-1505691723518-36a1b3e3d2b6?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 3,
      title: 'Healthcare',
      description: 'Reputation management, awareness campaigns, and professional events built on trust and accuracy.',
      emoji: '🩺',
      image: 'https://images.unsplash.com/photo-1582719478176-8fbd3f1f8b4f?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 4,
      title: 'Startups',
      description: 'Strategic PR and events to accelerate brand recognition, investor interest, and media positioning.',
      emoji: '🚀',
      image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 5,
      title: 'Food & Beverages',
      description: 'Campaigns and events that highlight quality, innovation, and customer experience, from openings to festivals.',
      emoji: '🍽️',
      image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 6,
      title: 'Education',
      description: 'Campaigns that build trust, strengthen institutional reputation, and increase visibility through events and thought leadership.',
      emoji: '🎓',
      image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    },
    {
      id: 7,
      title: 'Individuals',
      description: 'Personal branding, media exposure, and reputation building for professionals and public personalities.',
      emoji: '🧑‍🎤',
      image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
      inquireLink: '/contact',
      caseStudyLink: '#'
    }
  ];

  constructor() {}
}
