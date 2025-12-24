import React from 'react';

export const NEIGHBORHOODS = [
  'Upper East Side',
  'Upper West Side',
  'Midtown East',
  'Midtown West',
  'Chelsea',
  'Greenwich Village',
  'SoHo',
  'Tribeca',
  'Financial District',
  'Lower East Side',
  'East Village',
  'West Village',
  'Harlem',
  'Washington Heights',
  'Inwood',
  'Battery Park',
];

export const SERVICES = [
  {
    id: 1,
    title: 'Furnace Repair',
    description: 'Fast diagnosis and repair for all furnace types. We keep your Manhattan home warm year-round.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
  {
    id: 2,
    title: 'AC Installation',
    description: 'Central air and ductless mini-split systems. Perfect for NYC apartments and brownstones.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
      </svg>
    ),
  },
  {
    id: 3,
    title: 'Heat Pumps',
    description: 'Energy-efficient heating and cooling solutions. Ideal for NYC\'s variable climate.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    id: 4,
    title: 'Air Quality',
    description: 'Duct cleaning, filtration systems, and humidity control for healthier indoor air.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
];

export const FAQS = [
  {
    question: 'How quickly can you respond to emergency calls?',
    answer: 'We aim for sub-2-hour arrival times for urgent HVAC emergencies in Manhattan. Our fleet is strategically positioned throughout the city to navigate NYC traffic efficiently.',
  },
  {
    question: 'Do you service both residential and commercial properties?',
    answer: 'Yes, we handle everything from standard apartment heating to complex commercial rooftop cooling systems. We specialize in the dense urban environment of Manhattan.',
  },
  {
    question: 'What areas of NYC do you cover?',
    answer: 'We serve all of Manhattan from Battery Park to Inwood, plus select areas in Downtown Brooklyn and Long Island City. Our coverage map includes every major neighborhood.',
  },
  {
    question: 'Are your technicians licensed and insured?',
    answer: 'Absolutely. All our technicians are fully licensed, insured, and certified. We\'re a family-owned business since 2005, maintaining the highest standards of professionalism.',
  },
  {
    question: 'Do you offer free estimates?',
    answer: 'Yes, we provide free estimates for all HVAC installations and major repairs. Contact us to schedule a convenient time for our team to assess your needs.',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Chen',
    location: 'Upper East Side',
    rating: 5,
    text: 'They installed a new AC unit in my brownstone and were incredibly professional. Arrived on time, cleaned up perfectly, and the system works flawlessly.',
  },
  {
    id: 2,
    name: 'Michael Rodriguez',
    location: 'Financial District',
    rating: 5,
    text: 'Emergency furnace repair on a freezing Sunday night. They came within 90 minutes and had us warm again in no time. Outstanding service!',
  },
  {
    id: 3,
    name: 'Jennifer Park',
    location: 'Chelsea',
    rating: 5,
    text: 'Best HVAC company in Manhattan. Honest pricing, expert technicians, and they really understand NYC apartment systems. Highly recommend!',
  },
];

export const BRANDS = [
  'Carrier',
  'Trane',
  'Lennox',
  'Rheem',
  'Goodman',
  'York',
  'Daikin',
  'Mitsubishi',
];

export const BLOG_POSTS = [
  {
    id: 1,
    title: 'Winter HVAC Maintenance Checklist for NYC Apartments',
    excerpt: 'Keep your heating system running efficiently through Manhattan winters. Learn essential maintenance tips to avoid emergency repairs and reduce energy costs.',
    date: 'January 15, 2024',
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&h=450&fit=crop',
  },
  {
    id: 2,
    title: 'Why Ductless Mini-Splits Are Perfect for Brownstones',
    excerpt: 'Discover how ductless systems solve the unique challenges of NYC brownstone heating and cooling without major renovations or ductwork installation.',
    date: 'December 8, 2023',
    image: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=800&h=450&fit=crop',
  },
  {
    id: 3,
    title: 'Energy Efficiency Tips: Lower Your NYC Utility Bills',
    excerpt: 'Simple strategies to reduce HVAC energy consumption in Manhattan apartments. Save money while maintaining comfort in your home or office.',
    date: 'November 22, 2023',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=450&fit=crop',
  },
  {
    id: 4,
    title: 'Summer AC Prep: Getting Ready for NYC Heat Waves',
    excerpt: 'Prepare your air conditioning system before the summer heat hits. Essential checks and maintenance to ensure your AC is ready for Manhattan summers.',
    date: 'May 10, 2023',
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=450&fit=crop',
  },
];

