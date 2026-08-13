import React from 'react';
import TownTemplate from '@/components/TownTemplate';
import StructuredData from '@/components/StructuredData';
import TownFAQSchema from '@/components/TownFAQSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Eagle Bay Replacement Windows & Exteriors',
  description:
    'Replacement windows, siding, entry doors, and bathroom remodels for Eagle Bay, NY camps and year-round homes. Built for deep-woods weather.',
  keywords: 'Eagle Bay NY replacement windows, Eagle Bay siding installation, Eagle Bay bathroom remodel, entry doors Eagle Bay NY, Adirondack camp windows, remote camp window replacement, Fourth Lake home improvement',
  alternates: {
    canonical: '/adk/eagle-bay',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'Eagle Bay Replacement Windows, Siding & Baths | New York Sash',
    description:
      'Replacement windows, siding, entry doors, and bathroom remodels for Eagle Bay, NY camps and remote homes.',
    url: '/adk/eagle-bay',
    siteName: 'New York Sash - Adirondack Division',
    images: [
      {
        url: '/images/AdobeStock_440321067.jpeg',
        width: 1200,
        height: 630,
        alt: 'New York Sash replacement windows and siding installation in Eagle Bay, NY',
        type: 'image/jpeg',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Eagle Bay Replacement Windows & Siding | New York Sash',
    description: 'Replacement windows, siding, entry doors, and bathroom remodels in Eagle Bay, NY.',
    images: ['/images/AdobeStock_440321067.jpeg'],
    creator: '@NewYorkSash',
  },
};

export default function EagleBayPage() {
  const eagleBayData = {
    name: 'Eagle Bay',
    tagline: 'Windows & Exteriors for Remote Adirondack Camps',
    heroImage: '/images/AdobeStock_440321067.jpeg',
    description: 'We install replacement windows, siding, entry doors, and bathroom remodels for Eagle Bay camps and homes — including sites that take some work to reach.',
    highlights: [
      {
        title: 'Windows, Siding, Baths & Doors',
        description: 'One crew for the whole exterior and the bath — replacement windows, siding, entry doors, and one-day bathroom remodels.'
      },
      {
        title: 'Built for Hard-to-Reach Sites',
        description: 'We plan around limited access and short weather windows, so a remote camp gets the same clean install as a home in town.'
      },
      {
        title: 'Materials That Last in the Woods',
        description: 'Products chosen for low maintenance and long service life, because nobody wants to make the trip out for touch-ups.'
      }
    ],
    targetContent: {
      title: 'Eagle Bay: Remodeling Built for Remote Camps',
      content: [
        'Eagle Bay is where our crews work hardest. Camps sit well off the main road and often go months between visits, so the work has to be right the first time — there is no popping back out for a quick fix.',
        'From windows that frame the woods without leaking heat to bathrooms finished to handle freeze-thaw cycles, every Eagle Bay installation is planned for a place where routine maintenance is not easy to schedule.',
        'Every Eagle Bay project includes thorough weather sealing and our lifetime warranty, so a camp an hour from the nearest hardware store stays sound between visits.'
      ]
    },
    // TODO: swap in a real Eagle Bay project — photos, homeowner first names, scope, and intro copy.
    featuredProject: {
      title: 'Featured Eagle Bay Project Coming Soon',
      location: 'Eagle Bay, NY',
      intro: [
        'We are finishing photography on our most recent Eagle Bay installation. Check back shortly for the full before-and-after, or get in touch to talk through your own project.',
      ],
      photos: [
        {
          src: '/images/projects/eagle-bay/coming-soon.jpg',
          alt: 'Featured Eagle Bay project photography coming soon',
        },
      ],
    },
    successStories: [
      {
        title: 'Mountain Retreat Restoration',
        homeowner: 'The Hamilton Estate',
        project: 'Historic Window Restoration & Siding',
        description: 'A 1930s Great Camp needed careful restoration to preserve its character while updating for modern comfort and efficiency.',
        result: 'They perfectly balanced historical authenticity with modern performance. Our Great Camp looks exactly as it should but performs like a modern home.',
        timeframe: '6 days'
      },
      {
        title: 'Lakeside Luxury Upgrade',
        homeowner: 'Dr. & Mrs. Patterson',
        project: 'Master Suite Bathroom Remodel',
        description: 'Wanted a spa-quality bathroom to match the stunning lake views from their Eagle Bay retreat.',
        result: 'The new bathroom is absolutely stunning. Waking up to lake views and having this beautiful space to start the day - it\'s like living in a five-star resort.',
        timeframe: '1 day'
      }
    ],
    localFeatures: [
      {
        title: 'Great Camp Heritage',
        description: 'Eagle Bay is home to historic Adirondack Great Camps, requiring specialized restoration expertise.',
        connection: 'We handle restoration work that keeps the original character intact while bringing weather performance up to date.'
      },
      {
        title: 'Premier Location',
        description: 'As one of the most exclusive areas in the Adirondacks, Eagle Bay demands the highest quality craftsmanship.',
        connection: 'Premium product lines and careful trim detail, finished to the standard Eagle Bay camps expect.'
      },
      {
        title: 'Natural Splendor',
        description: 'Surrounded by pristine wilderness and crystal-clear lakes, properties here showcase nature\'s beauty.',
        connection: 'We size and place windows to make the most of the view while still holding heat through a deep-woods winter.'
      }
    ]
  };

  return (
    <>
      <StructuredData type="townPage" townName="Eagle Bay" townSlug="eagle-bay" />
      <TownFAQSchema townName="Eagle Bay" townSlug="eagle-bay" />
      <TownTemplate townData={eagleBayData} />
    </>
  );
}