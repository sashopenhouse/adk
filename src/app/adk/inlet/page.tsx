import React from 'react';
import TownTemplate from '@/components/TownTemplate';
import StructuredData from '@/components/StructuredData';
import TownFAQSchema from '@/components/TownFAQSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Inlet Replacement Windows & Bathroom Remodeling',
  description:
    'Replacement windows, one-day bathroom remodels, siding, and entry doors for Inlet, NY homes and lakefront camps. Built for Adirondack weather. 35+ years.',
  keywords: 'Inlet NY replacement windows, Inlet bathroom remodel, Inlet siding installation, entry doors Inlet NY, lakefront window replacement, Fulton Chain home improvement, Adirondack window company, camp window replacement Inlet',
  alternates: {
    canonical: '/adk/inlet',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'Inlet Replacement Windows, Baths, Siding & Doors | New York Sash',
    description:
      'Replacement windows, one-day bathroom remodels, siding, and entry doors for Inlet, NY homes and lakefront camps.',
    url: '/adk/inlet',
    siteName: 'New York Sash - Adirondack Division',
    images: [
      {
        url: '/images/AdobeStock_364798487.jpeg',
        width: 1200,
        height: 630,
        alt: 'New York Sash replacement windows and home improvement services in Inlet, NY',
        type: 'image/jpeg',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Inlet Replacement Windows & Baths | New York Sash',
    description: 'Replacement windows, bathroom remodels, siding, and entry doors in Inlet, NY.',
    images: ['/images/AdobeStock_364798487.jpeg'],
    creator: '@NewYorkSash',
  },
};

export default function InletPage() {
  const inletData = {
    name: 'Inlet',
    tagline: 'Premium Windows & Baths for Lakefront Homes',
    heroImage: '/images/AdobeStock_364798487.jpeg',
    description: 'We install replacement windows, bathroom remodels, siding, and entry doors for Inlet lakefront homes and camps — finished to a standard that suits the setting.',
    highlights: [
      {
        title: 'Windows, Baths, Siding & Doors',
        description: 'A full range for the whole home — replacement windows, moisture-sealed bathrooms, durable siding, and solid entry doors.'
      },
      {
        title: 'Finished for Lakefront Homes',
        description: 'Premium product lines and careful trim work for properties where the finish detail matters as much as the performance.'
      },
      {
        title: 'Whole-Home Projects',
        description: 'Windows, siding, doors, and baths handled together on one schedule, so the house is not torn up for months.'
      }
    ],
    targetContent: {
      title: 'Inlet: Craftsmanship for Lakefront Homes',
      content: [
        'Inlet homeowners tend to care about how the work looks as much as how it performs. Our installations are detailed to disappear into the house — clean trim lines, tight reveals, and finishes chosen to suit the property.',
        'That means windows sized to hold the lake view, bathrooms sealed against lakefront humidity, premium siding that sheds mountain weather, and entry doors that shut solidly for years.',
        'Every Inlet installation is backed by our lifetime warranty on parts and labor, installed by factory-trained crews who do this work in the Adirondacks year-round.'
      ]
    },
    // TODO: swap in a real Inlet project — photos, homeowner first names, scope, and intro copy.
    featuredProject: {
      title: 'Featured Inlet Project Coming Soon',
      location: 'Inlet, NY',
      intro: [
        'We are finishing photography on our most recent Inlet installation. Check back shortly for the full before-and-after, or get in touch to talk through your own project.',
      ],
      photos: [
        {
          src: '/images/projects/inlet/coming-soon.jpg',
          alt: 'Featured Inlet project photography coming soon',
        },
      ],
    },
    successStories: [
      {
        title: 'Waterfront Cabin Revival',
        homeowner: 'Bob & Susan Mitchell',
        project: 'Siding & Window Package',
        description: 'Their family cabin had beautiful lake access but the exterior was weathered from decades of Adirondack storms. Time for a complete refresh.',
        result: 'The cabin looks brand new but still has that classic Adirondack feel. The new siding and windows will protect our investment for generations.',
        timeframe: '4 days'
      },
      {
        title: 'Cozy Bathroom Upgrade',
        homeowner: 'The Kawasaki Family',
        project: 'Compact Bathroom Remodel',
        description: 'Their small cabin bathroom needed to be both functional and relaxing after long days exploring the Fulton Chain.',
        result: 'They maximized every inch perfectly. Now we have a beautiful bathroom that feels spacious despite the small footprint.',
        timeframe: '1 day'
      }
    ],
    localFeatures: [
      {
        title: 'Fulton Chain Access',
        description: 'Inlet serves as a gateway to the famous Fulton Chain of Lakes, attracting boaters and water enthusiasts.',
        connection: 'We choose moisture-resistant materials suited to the humidity that comes with living on the water.'
      },
      {
        title: 'Small Town Charm',
        description: 'This tight-knit community values quality craftsmanship and long-term relationships.',
        connection: 'Our lifetime warranty and local crews match the standard Inlet homeowners expect from a contractor.'
      },
      {
        title: 'Seasonal Residents',
        description: 'Many properties are seasonal camps that need to withstand months of vacancy and harsh weather.',
        connection: 'We install work that stays sound through months of vacancy and opens up ready in the spring.'
      }
    ]
  };

  return (
    <>
      <StructuredData type="townPage" townName="Inlet" townSlug="inlet" />
      <TownFAQSchema townName="Inlet" townSlug="inlet" />
      <TownTemplate townData={inletData} />
    </>
  );
}