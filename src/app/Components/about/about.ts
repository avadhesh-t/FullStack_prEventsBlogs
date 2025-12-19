import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TeamMember {
  id: number;
  name: string;
  position: string;
  description: string;
  image: string;
  
}

interface CoreValue {
  id: number;
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  // Team Members Data
  teamMembers: TeamMember[] = [
    {
      id: 1,
      name: 'Jane Doe',
      position: 'CEO & Founder',
      description: '15+ years leading PR and event strategy.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 2,
      name: 'John Smith',
      position: 'Event Director',
      description: 'Specialist in large-scale corporate and hybrid events.',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 3,
      name: 'Emily Johnson',
      position: 'PR Strategist',
      description: 'Media relations and integrated digital campaigns.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80'
    },
    {
      id: 4,
      name: 'Michael Lee',
      position: 'Digital Marketer',
      description: 'Social and performance marketing lead.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
    }
  ];

  // Core Values Data
  coreValues: CoreValue[] = [
    {
      id: 1,
      title: 'Creative Approach',
      description: 'Ideas that emotionally connect brands with audiences.'
    },
    {
      id: 2,
      title: 'Experienced Team',
      description: 'PR and event professionals with industry expertise.'
    },
    {
      id: 3,
      title: 'Result-Oriented',
      description: 'Measurable outcomes and tangible ROI from every initiative.'
    },
    {
      id: 4,
      title: 'Client-Centric',
      description: 'Tailored strategies aligned with each client\'s identity and goals.'
    }
  ];

  // Company Info
  companyInfo = {
    heroHeading: 'We build brands through memorable stories and events',
    heroDescription: 'Optimistic PR & Events combines strategic PR, creative storytelling and flawless event execution to help brands connect with audiences and deliver measurable results.',
    heroImage: 'https://images.unsplash.com/photo-1515165562835-cf9a7d91b5f8?auto=format&fit=crop&w=900&q=80',
    storyTitle: 'Our Story',
    storyPart1: 'Founded to redefine PR and events, we began as a boutique agency delivering bold, creative campaigns. Today, we are a full-service team helping brands tell stories that matter — across media, digital and live experiences.',
    storyPart2: 'Our approach blends research, creative strategy and flawless execution to build reputation, drive engagement and create meaningful impact.',
    ctaHeading: 'Ready to tell your story?',
    ctaDescription: 'We blend creativity with strategy to deliver PR campaigns and events that move audiences. Let\'s chat about your next project.'
  };

  constructor() {}
}
