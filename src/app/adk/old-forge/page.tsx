import React from 'react';
import TownTemplate from '@/components/TownTemplate';
import StructuredData from '@/components/StructuredData';
import TownFAQSchema from '@/components/TownFAQSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Old Forge Replacement Windows, Siding & Baths',
  description:
    'Replacement windows, siding, entry doors, and one-day bathroom remodels for Old Forge, NY homes and lakefront camps. 35+ years, lifetime-backed.',
  keywords: 'Old Forge NY replacement windows, Old Forge siding installation, Old Forge bathroom remodel, entry doors Old Forge NY, lakefront window replacement, Fulton Chain home improvement, Adirondack camp windows, double hung windows Old Forge',
  alternates: {
    canonical: '/adk/old-forge',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'Old Forge Replacement Windows, Siding, Baths & Doors | New York Sash',
    description:
      'Replacement windows, siding, entry doors, and one-day bathroom remodels for Old Forge, NY homes and lakefront camps.',
    url: '/adk/old-forge',
    siteName: 'New York Sash - Adirondack Division',
    images: [
      {
        url: '/images/AdobeStock_342902991.jpeg',
        width: 1200,
        height: 630,
        alt: 'New York Sash replacement windows and siding installation in Old Forge, NY',
        type: 'image/jpeg',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Old Forge Replacement Windows & Siding | New York Sash',
    description: 'Replacement windows, siding, entry doors, and bathroom remodels in Old Forge, NY.',
    images: ['/images/AdobeStock_342902991.jpeg'],
    creator: '@NewYorkSash',
  },
};

export default function OldForgePage() {
  const oldForgeData = {
    name: 'Old Forge',
    tagline: 'Windows, Siding & Baths for Lakefront Camps',
    heroImage: '/images/AdobeStock_342902991.jpeg',
    description: 'We install replacement windows, siding, entry doors, and one-day bathroom remodels for Old Forge homes and lakefront camps.',
    highlights: [
      {
        title: 'Windows That Hold the View',
        description: 'Energy-efficient replacement windows sized and sealed to open up a lakefront room without giving up warmth in January.'
      },
      {
        title: 'One-Day Bathroom Remodels',
        description: 'Bathroom installations finished in a single day using moisture-resistant materials suited to lakefront humidity and seasonal use.'
      },
      {
        title: 'Siding & Entry Doors',
        description: 'Low-maintenance siding and solid entry doors built for mountain weather, lake effect snow, and long stretches between visits.'
      }
    ],
    targetContent: {
      title: 'Old Forge: Remodeling Built for Lake Country',
      content: [
        'Old Forge sits at the heart of Adirondack recreation, and its homes live two lives — full of guests all summer, then quiet through the winter. We build for both, so the house handles a crowd in July and sits sound in February.',
        'That means windows that stand up to ice, bathrooms sealed against humidity swings, siding that sheds mountain storms, and entry doors that still shut true after a hard winter.',
        'With our lifetime warranty on parts and labor, Old Forge homeowners can close up in the fall knowing the work will still be right when they open up in the spring.'
      ]
    },
    featuredProject: {
      title: 'A Dining Room Built Around the View',
      location: 'Old Forge, NY',
      homeowner: 'Robert & Marie',
      scope: ['Double Hung Windows', 'Picture Window', 'Mulled Unit'],
      intro: [
        'Robert and Marie wanted their dining room to open onto the back yard instead of looking at it through a divided frame. The answer was a single mulled unit: a wide picture window in the center, flanked by a double hung on each side.',
        'The fixed center pane keeps the sightline clear across the garden and patio, while the two double hungs still open for cross-breeze on summer evenings. Finished with natural wood interior trim to match the room.',
      ],
      photos: [
        {
          src: '/images/projects/imundo-old-forge/dining-after.jpg',
          alt: 'Dining room window wall after installation: a wide center picture window flanked by two grid-pattern double hung windows, framed in natural wood trim and looking out over a back yard and patio',
          stage: 'After' as const,
          caption: 'Double hung, picture window, double hung — mulled into one unit',
        },
      ],
    },
    successStories: [
      {
        title: 'Lake House Transformation',
        homeowner: 'The Morrison Family',
        project: 'Complete Window & Siding Update',
        description: 'Their 1970s lake house had beautiful views but needed serious updates to handle Adirondack weather and improve energy efficiency.',
        result: 'The new windows and siding completely transformed our lake house. We can enjoy those gorgeous views year-round now, and our heating bills are half what they used to be.',
        timeframe: '3 days'
      },
      {
        title: 'Resort-Style Bathroom Retreat',
        homeowner: 'Janet & Michael Torres',
        project: 'Master Bathroom One-Day Remodel',
        description: 'Wanted a spa-like bathroom to relax in after long days on the lake. The old bathroom felt cramped and outdated.',
        result: 'It feels like we have our own private resort bathroom. The one-day process was incredible - we left for the lake in the morning and came home to a completely new space.',
        timeframe: '1 day'
      }
    ],
    localFeatures: [
      {
        title: 'Tourist Town Living',
        description: 'Old Forge balances year-round residents with seasonal visitors, creating unique home improvement needs.',
        connection: 'We build for both patterns of use — a full-time household and a camp full of summer guests.'
      },
      {
        title: 'Extreme Weather',
        description: 'From summer heat to some of New York\'s coldest winters, Old Forge sees it all.',
        connection: 'Our products are rated for temperature extremes, so they perform through every Adirondack season.'
      },
      {
        title: 'Lake & Mountain Views',
        description: 'Many homes have stunning natural views that deserve the right windows to frame them.',
        connection: 'We size windows to make the most of a view without giving up energy efficiency.'
      }
    ]
  };

  return (
    <>
      <StructuredData type="townPage" townName="Old Forge" townSlug="old-forge" />
      <TownFAQSchema townName="Old Forge" townSlug="old-forge" />
      <TownTemplate townData={oldForgeData} />
    </>
  );
}