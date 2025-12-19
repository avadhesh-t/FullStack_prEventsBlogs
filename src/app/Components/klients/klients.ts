import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Client {
  id: number;
  name: string;
  logo: string;
  description: string;
  industry: string;
  caseStudyLink?: string;
}

interface ClientCategory {
  id: number;
  category: string;
  icon: string;
  description: string;
}

@Component({
  selector: 'app-klients',
  imports: [CommonModule, RouterLink],
  templateUrl: './klients.html',
  styleUrl: './klients.css',
})
export class Klients {
  // Page data
  pageTitle = 'Trusted by Leading Brands';
  
  pageIntro = 'We are proud to have worked with corporates, startups, NGOs, and lifestyle brands. Our clientele ranges across industries including Technology, Education, Fashion, FMCG, Hospitality, and Real Estate.';

  ctaText = 'Join our roster of satisfied clients.';

  // Client categories
  categories: ClientCategory[] = [
    {
      id: 1,
      category: 'Technology',
      icon: '💻',
      description: 'Product launches, innovation campaigns, and digital transformation PR'
    },
    {
      id: 2,
      category: 'FMCG & Retail',
      icon: '🛍️',
      description: 'Brand positioning, product launches, and retail activations'
    },
    {
      id: 3,
      category: 'Hospitality & Luxury',
      icon: '✨',
      description: 'Grand openings, gala events, and experiential marketing'
    },
    {
      id: 4,
      category: 'Education',
      icon: '🎓',
      description: 'Campus building, student recruitment, and institutional PR'
    },
    {
      id: 5,
      category: 'Healthcare',
      icon: '🏥',
      description: 'Medical conferences, awareness campaigns, and healthcare PR'
    },
    {
      id: 6,
      category: 'Real Estate & Construction',
      icon: '🏗️',
      description: 'Project launches, investor relations, and community events'
    }
  ];

  // Featured clients
  clients: Client[] = [
    {
      id: 1,
      name: 'TechVision',
      logo: 'https://via.placeholder.com/180x70?text=TechVision&bg=00d4ff&color=1a1a2e',
      description: 'Tech Innovators - Multiple product launches and PR campaigns.',
      industry: 'Technology',
      caseStudyLink: '#'
    },
    {
      id: 2,
      name: 'BrightFuture',
      logo: 'https://via.placeholder.com/180x70?text=BrightFuture&bg=00b8e6&color=1a1a2e',
      description: 'Sustainable Leaders - Brand rebranding and eco-events.',
      industry: 'Sustainability',
      caseStudyLink: '#'
    },
    {
      id: 3,
      name: 'InnovateX',
      logo: 'https://via.placeholder.com/180x70?text=InnovateX&bg=0099cc&color=ffffff',
      description: 'Global Consultants - Annual galas and team retreats.',
      industry: 'Consulting',
      caseStudyLink: '#'
    },
    {
      id: 4,
      name: 'GlobalReach',
      logo: 'https://via.placeholder.com/180x70?text=GlobalReach&bg=007aa3&color=ffffff',
      description: 'International Network - Crisis comms and media training.',
      industry: 'Communications',
      caseStudyLink: '#'
    },
    {
      id: 5,
      name: 'StarMedia',
      logo: 'https://via.placeholder.com/180x70?text=StarMedia&bg=ff6b6b&color=ffffff',
      description: 'Entertainment Giant - Red carpet events and influencer PR.',
      industry: 'Entertainment',
      caseStudyLink: '#'
    },
    {
      id: 6,
      name: 'GreenWave',
      logo: 'https://via.placeholder.com/180x70?text=GreenWave&bg=51cf66&color=1a1a2e',
      description: 'ESG Pioneers - Sustainable conferences and advocacy campaigns.',
      industry: 'Sustainability',
      caseStudyLink: '#'
    },
    {
      id: 7,
      name: 'NextGen Studios',
      logo: 'https://via.placeholder.com/180x70?text=NextGen+Studios&bg=845ef7&color=ffffff',
      description: 'Creative Production House - Event production and media creation.',
      industry: 'Creative Services',
      caseStudyLink: '#'
    },
    {
      id: 8,
      name: 'EduLeaders',
      logo: 'https://via.placeholder.com/180x70?text=EduLeaders&bg=4ecdc4&color=1a1a2e',
      description: 'Educational Institution - Student recruitment and campus PR.',
      industry: 'Education',
      caseStudyLink: '#'
    }
  ];

  constructor() {}
}
