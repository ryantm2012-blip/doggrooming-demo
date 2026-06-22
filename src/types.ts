export interface GroomingService {
  id: string;
  name: string;
  description: string;
  startingPrice: number;
  duration: string;
  benefits: string[];
  features: string[];
  icon: string; // Lucide icon name
  category: 'grooming' | 'care' | 'specialty';
}

export interface WhyChooseCard {
  title: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  alt: string;
  category: 'all' | 'small' | 'large' | 'puppy' | 'transformation' | 'breed';
  title?: string;
  description?: string;
  beforeUrl?: string; // For transformations
  afterUrl?: string;  // For transformations
}

export interface Testimonial {
  id: string;
  name: string;
  dogName: string;
  dogBreed: string;
  rating: number;
  review: string;
  date: string;
  avatarUrl?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'general' | 'services' | 'health-safety' | 'booking';
}

export interface BookingDetails {
  serviceId: string;
  dogName: string;
  dogBreed: string;
  dogSize: 'small' | 'medium' | 'large' | 'giant';
  ownerName: string;
  ownerPhone: string;
  ownerEmail: string;
  preferredDate: string;
  preferredTimeSlot: string; // 'morning' | 'afternoon'
  specialNotes?: string;
}
