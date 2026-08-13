import React from 'react';
import TownTemplate from '@/components/TownTemplate';
import StructuredData from '@/components/StructuredData';
import TownFAQSchema from '@/components/TownFAQSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Boonville Replacement Windows & Home Remodeling',
  description:
    'Replacement windows, bathroom remodels, siding, and entry doors for Boonville, NY homes. Built for North Country weather. 35+ years, lifetime-backed.',
  keywords: 'Boonville NY replacement windows, Boonville bathroom remodel, Boonville siding installation, entry doors Boonville NY, North Country window company, Boonville home improvement, Adirondack window replacement',
  alternates: {
    canonical: '/adk/boonville',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'Boonville Replacement Windows, Baths, Siding & Doors | New York Sash',
    description:
      'Replacement windows, one-day bathroom remodels, siding, and entry doors in Boonville, NY, backed by a lifetime warranty.',
    url: '/adk/boonville',
    siteName: 'New York Sash - Adirondack Division',
    images: [
      {
        url: '/images/AdobeStock_301479907.jpeg',
        width: 1200,
        height: 630,
        alt: 'New York Sash replacement windows, siding, and door installation in Boonville, NY',
        type: 'image/jpeg',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Boonville Replacement Windows & Baths | New York Sash',
    description: 'Replacement windows, bathroom remodels, siding, and entry doors in Boonville, NY.',
    images: ['/images/AdobeStock_301479907.jpeg'],
    creator: '@NewYorkSash',
  },
};

export default function BoonvillePage() {
  const boonvilleData = {
    name: 'Boonville',
    tagline: 'Windows, Baths & Exteriors Built for North Country Winters',
    heroImage: '/images/AdobeStock_301479907.jpeg',
    description: 'We install replacement windows, bathroom remodels, siding, and entry doors for Boonville homes — built to handle North Country winters.',
    highlights: [
      {
        title: 'Energy-Efficient Replacement Windows',
        description: 'Custom replacement windows that cut drafts and lower energy costs through North Country winters, with a seal built to last.'
      },
      {
        title: 'One-Day Bathroom Remodels',
        description: 'Transform your bathroom in a single day with moisture-resistant materials made for humidity and temperature swings.'
      },
      {
        title: 'Durable Siding & Entry Doors',
        description: 'Low-maintenance siding and solid entry doors chosen to stand up to ice, snow, and summer storms without constant upkeep.'
      }
    ],
    targetContent: {
      title: 'Boonville: Home Improvement Built for the North Country',
      content: [
        'As the gateway to the Adirondacks, Boonville homes take a beating from the weather. We install windows that seal out winter winds, bathrooms finished in materials that shrug off seasonal humidity, and siding that handles ice, snow, and summer storms.',
        'Our factory-trained installers know North Country homes need more than a standard install. We take the time to get the fit and the flashing right, so the work holds up season after season.',
        'Every installation comes with our lifetime warranty — coverage that lasts as long as you own the home, because Adirondack weather never really lets up.'
      ]
    },
    // TODO: swap in a real Boonville project — photos, homeowner first names, scope, and intro copy.
    featuredProject: {
      title: 'Featured Boonville Project Coming Soon',
      location: 'Boonville, NY',
      intro: [
        'We are finishing photography on our most recent Boonville installation. Check back shortly for the full before-and-after, or get in touch to talk through your own project.',
      ],
      photos: [
        {
          src: '/images/projects/boonville/coming-soon.jpg',
          alt: 'Featured Boonville project photography coming soon',
        },
      ],
    },
    successStories: [
      {
        title: 'Historic Home Gets Modern Comfort',
        homeowner: 'The Hendersons',
        project: 'Complete Window Replacement',
        description: 'Living in a 1920s farmhouse meant charm but also drafty winters. After 15 years of high heating bills, the Hendersons decided it was time for new windows.',
        result: 'Our energy costs dropped 40% the first winter, and the house feels so much more comfortable. The new windows look perfect with our home\'s character.',
        timeframe: '2 days'
      },
      {
        title: 'From Outdated to Outstanding',
        homeowner: 'Maria & Robert Chen',
        project: 'One-Day Bathroom Remodel',
        description: 'Their 1980s bathroom was showing its age, but they dreaded a long renovation. Our one-day remodel gave them the spa-like retreat they wanted.',
        result: 'We couldn\'t believe the transformation happened in just one day. It\'s like having a luxury hotel bathroom in our North Country home.',
        timeframe: '1 day'
      }
    ],
    localFeatures: [
      {
        title: 'North Country Gateway',
        description: 'Boonville sits at the perfect crossroads - close enough to Utica for convenience, but surrounded by Adirondack beauty.',
        connection: 'We install work that holds up whether the house is lived in daily or closed up for a stretch.'
      },
      {
        title: 'Four-Season Living',
        description: 'From summer festivals to winter sports, Boonville residents live actively year-round in challenging weather.',
        connection: 'Our products and sealing methods are rated for the full North Country range, from -20°F to 90°F.'
      },
      {
        title: 'Historic Character',
        description: 'Many Boonville homes have incredible character and architectural details worth preserving.',
        connection: 'We handle upgrades that keep a home' + "'" + 's original character while bringing its performance up to date.'
      }
    ]
  };

  return (
    <>
      <StructuredData type="townPage" townName="Boonville" townSlug="boonville" />
      <TownFAQSchema townName="Boonville" townSlug="boonville" />
      <TownTemplate townData={boonvilleData} />
    </>
  );
}