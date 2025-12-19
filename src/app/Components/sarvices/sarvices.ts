import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  buttonText: string;
  buttonLink: string;
}

@Component({
  selector: 'app-sarvices',
  imports: [CommonModule, RouterLink],
  templateUrl: './sarvices.html',
  styleUrl: './sarvices.css',
})
export class Sarvices {
  // Page data
  pageTitle = 'Our Comprehensive PR & Events Services';
  
  pageIntro = 'Discover how our tailored services can elevate your brand. We offer a 360° suite of services designed to enhance brand presence and engage audiences effectively.';

  consultationText = 'All services are customized to your needs. Contact us for a free consultation.';

  // Services array with all details
  services: Service[] = [
    {
      id: 1,
      title: 'Public Relations & Media Relations',
      description: 'Press conferences, media outreach, and press release distribution to build credible coverage and sustained visibility.',
      icon: 'fa-bullhorn',
      image: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80',
      features: [
        'Press conferences & media events',
        'Targeted outreach and journalist relationships',
        'Reputation and brand image management'
      ],
      buttonText: 'Enquire',
      buttonLink: '/contact'
    },
    {
      id: 2,
      title: 'Event Planning & Management',
      description: 'End-to-end event production from concept to delivery — corporate events, product launches, and hybrid experiences.',
      icon: 'fa-calendar-check',
      image: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80',
      features: [
        'Corporate events, seminars & conferences',
        'Product launches & exhibition management',
        'Sustainable event planning and logistics'
      ],
      buttonText: 'Enquire',
      buttonLink: '/contact'
    },
    {
      id: 3,
      title: 'Branding & Communication',
      description: 'Strategic brand work that includes storytelling, identity, and communication plans that resonate with stakeholders.',
      icon: 'fa-paint-brush',
      image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
      features: [
        'Brand strategy & storytelling',
        'Creative campaigns & identity building',
        'Corporate communications and investor relations'
      ],
      buttonText: 'Enquire',
      buttonLink: '/contact'
    },
    {
      id: 4,
      title: 'Digital & Corporate PR',
      description: 'Integrated digital PR and ORM to manage online reputation and amplify thought leadership across channels.',
      icon: 'fa-globe',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80',
      features: [
        'Online Reputation Management',
        'Social media strategy & content creation',
        'Influencer and digital partnerships'
      ],
      buttonText: 'Enquire',
      buttonLink: '/contact'
    },
    {
      id: 5,
      title: 'Media Relations & PR Campaigns',
      description: 'Secure high-impact media coverage through targeted pitches, press releases, and influencer partnerships. Our PR campaigns have generated millions in earned media value for clients across industries.',
      icon: 'fa-bullhorn',
      image: 'https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=800&q=80',
      features: [
        'Press release distribution to 500+ outlets',
        'Influencer collaborations and endorsements',
        'Crisis communication support and training'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 6,
      title: 'Corporate & Social Events Management',
      description: 'Plan and execute seamless events, from virtual webinars to hybrid conferences. We handle logistics, AV production, and attendee engagement for flawless execution that exceeds expectations.',
      icon: 'fa-calendar-check',
      image: 'https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=800&q=80',
      features: [
        'Product launches & galas for 50-5000 attendees',
        'Team-building retreats and workshops',
        'Sustainable event planning with eco-certifications'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 7,
      title: 'Branding & Digital Marketing',
      description: 'Build a cohesive brand identity with SEO-optimized content, social media strategies, and visual storytelling that resonates across platforms. Track success with analytics dashboards.',
      icon: 'fa-paint-brush',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
      features: [
        'Brand audits & repositioning workshops',
        'Social media management and growth hacking',
        'Content creation, SEO, and PPC campaigns'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 8,
      title: 'Crisis Communication',
      description: 'Navigate challenges with proactive strategies, rapid response plans, and reputation management to protect and restore your brand\'s integrity during tough times.',
      icon: 'fa-shield-alt',
      image: 'https://images.unsplash.com/photo-1581091215367-6b1a4f3e8af6?auto=format&fit=crop&w=800&q=80',
      features: [
        'Risk assessment and scenario planning',
        'Stakeholder communications and media training',
        'Post-crisis recovery and monitoring'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 9,
      title: 'Brand Strategy & Communication',
      description: 'Brand Strategy, storytelling, creative campaigns and corporate communications to build a differentiated brand identity.',
      icon: 'fa-bullseye',
      image: 'https://images.unsplash.com/photo-1508385082359-f9b3b3768f8f?auto=format&fit=crop&w=800&q=80',
      features: [
        'Brand strategy & storytelling',
        'Creative campaigns & identity building',
        'Corporate communication and investor relations'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 10,
      title: 'Digital & Corporate PR',
      description: 'Online reputation management, digital PR and integrated campaigns that bridge traditional media and digital channels.',
      icon: 'fa-globe',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
      features: [
        'Online Reputation Management (ORM)',
        'Digital PR & thought leadership',
        'Analytics-driven reporting'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    },
    {
      id: 11,
      title: 'Social Media Strategy & Influencer Marketing',
      description: 'Social-first campaigns and influencer partnerships to grow awareness and drive engagement across platforms.',
      icon: 'fa-share-alt',
      image: 'https://images.unsplash.com/photo-1611532736579-6b16e2b50449?auto=format&fit=crop&w=800&q=80',
      features: [
        'Social media strategy & content creation',
        'Influencer marketing & campaign management',
        'Community management and engagement'
      ],
      buttonText: 'Get Quote',
      buttonLink: '/contact'
    }
  ];

  constructor() {}
}
