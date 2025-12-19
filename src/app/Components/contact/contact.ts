import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface ContactInfo {
  label: string;
  value: string;
  icon?: string;
  href?: string;
}

interface ServiceOption {
  value: string;
  label: string;
}

@Component({
  selector: 'app-contact',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactForm!: FormGroup;
  isSubmitting = signal(false);
  submitSuccess = signal(false);
  submitError = signal(false);
  successMessage = signal('');

  // Page data
  pageTitle = 'Get in Touch';
  pageIntro = 'Ready to elevate your brand? Tell us about your project and timeline — we\'ll respond within 24 hours to start the conversation.';
  
  // Contact information
  contactDetails: ContactInfo[] = [
    {
      label: 'Email',
      value: 'info@optimisticprandevents.in',
      href: 'mailto:info@optimisticprandevents.in'
    },
    {
      label: 'Phone',
      value: '+91-9599862332',
      href: 'tel:+919599862332'
    },
    {
      label: 'Address',
      value: 'C 908 Ace Platinum Zeta -1, Greater Noida - 201306'
    },
    {
      label: 'Hours',
      value: 'Mon - Fri, 9:00 AM - 6:00 PM'
    }
  ];

  // Service options for dropdown
  serviceOptions: ServiceOption[] = [
    { value: '', label: 'Select a service' },
    { value: 'pr-campaigns', label: 'PR Campaigns' },
    { value: 'events', label: 'Events Management' },
    { value: 'branding', label: 'Branding & Digital' },
    { value: 'crisis', label: 'Crisis Communication' },
    { value: 'consultation', label: 'Free Consultation' }
  ];

  // Social media links
  socialLinks = {
    facebook: 'https://facebook.com/optimisticprandevents',
    instagram: 'https://instagram.com/optimisticprandevents',
    linkedin: 'https://linkedin.com/company/optimisticprandevents'
  };

  // Website URL
  websiteUrl = 'https://optimisticprandevents.in';

  constructor(private fb: FormBuilder) {
    this.initializeForm();
  }

  /**
   * Initialize the contact form with validation
   */
  private initializeForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.pattern(/^[+]?[\d\s()-]{7,}$/)]],
      service: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  /**
   * Get form control for template
   */
  get formControls() {
    return this.contactForm.controls;
  }

  /**
   * Handle form submission
   */
  onSubmit(): void {
    if (this.contactForm.valid) {
      this.isSubmitting.set(true);
      this.submitError.set(false);

      // Simulate API call (replace with actual backend call)
      setTimeout(() => {
        try {
          const formData = this.contactForm.value;
          console.log('Form submitted:', formData);

          // Reset form and show success message
          this.submitSuccess.set(true);
          this.successMessage.set(
            'Thank you! Your message has been sent. We\'ll respond within 24 hours.'
          );

          // Reset form
          this.contactForm.reset();

          // Hide success message after 5 seconds
          setTimeout(() => {
            this.submitSuccess.set(false);
          }, 5000);
        } catch (error) {
          this.submitError.set(true);
        } finally {
          this.isSubmitting.set(false);
        }
      }, 500);
    } else {
      // Mark all fields as touched to show validation errors
      Object.keys(this.contactForm.controls).forEach(key => {
        this.contactForm.get(key)?.markAsTouched();
      });
    }
  }

  /**
   * Check if a form field is invalid and touched
   */
  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  /**
   * Get error message for a form field
   */
  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);
    if (!field || !field.errors) return '';

    if (field.errors['required']) {
      return `${this.formatFieldName(fieldName)} is required`;
    }
    if (field.errors['email']) {
      return 'Please enter a valid email address';
    }
    if (field.errors['minlength']) {
      const minLength = field.errors['minlength'].requiredLength;
      return `${this.formatFieldName(fieldName)} must be at least ${minLength} characters`;
    }
    if (field.errors['pattern']) {
      return 'Please enter a valid phone number';
    }

    return 'Invalid input';
  }

  /**
   * Format field name for error messages
   */
  private formatFieldName(fieldName: string): string {
    return fieldName
      .split(/(?=[A-Z])/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  }
}
