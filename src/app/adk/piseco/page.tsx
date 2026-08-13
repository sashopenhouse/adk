import React from 'react';
import TownTemplate from '@/components/TownTemplate';
import StructuredData from '@/components/StructuredData';
import TownFAQSchema from '@/components/TownFAQSchema';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Piseco Replacement Windows, Baths & Siding',
  description:
    'Replacement windows, one-day bathroom remodels, siding, and entry doors for Piseco, NY camps and year-round homes. 35+ years, lifetime-backed.',
  keywords:
    'Piseco NY replacement windows, Piseco bathroom remodel, Piseco siding installation, entry doors Piseco NY, Piseco Lake camp windows, Adirondack camp window replacement, Speculator NY windows',
  alternates: {
    canonical: '/adk/piseco',
  },
  robots: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
  openGraph: {
    title: 'Piseco Replacement Windows, Baths, Siding & Doors | New York Sash',
    description:
      'Replacement windows, one-day bathroom remodels, siding, and entry doors for Piseco, NY camps and homes.',
    url: '/adk/piseco',
    siteName: 'New York Sash - Adirondack Division',
    images: [
      {
        url: '/images/piseco-image.jpeg',
        width: 1200,
        height: 630,
        alt: 'New York Sash replacement windows and home improvement services in Piseco, NY',
        type: 'image/jpeg',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Piseco Replacement Windows & Baths | New York Sash',
    description:
      'Replacement windows, bathroom remodels, siding, and entry doors in Piseco, NY.',
    images: ['/images/piseco-image.jpeg'],
    creator: '@NewYorkSash',
  },
};

export default function PisecoPage() {
  const pisecoData = {
    name: 'Piseco',
    tagline: 'Replacement Windows & Baths for Adirondack Camps',
    heroImage: '/images/piseco-image.jpeg',
    description:
      'We install replacement windows, bathroom remodels, siding, and entry doors for Piseco camps and year-round homes.',
    highlights: [
      {
        title: 'Weather-Ready Window Systems',
        description:
          'Replacement windows with advanced sealing to defend against wind, cold, and moisture while improving comfort and efficiency.',
      },
      {
        title: 'Moisture-Resistant Bathroom Upgrades',
        description:
          'Fast, durable bathroom remodel solutions built to handle seasonal humidity and temperature swings common in Adirondack homes.',
      },
      {
        title: 'Siding & Entry Doors',
        description:
          'Siding and entry doors built for mountain weather, whether the camp is lived in year-round or opened up a few weeks a season.',
      },
    ],
    targetContent: {
      title: 'Piseco: Remodeling for Seasonal and Year-Round Homes',
      content: [
        'Piseco homes take on changing mountain weather, long winters, and months of sitting empty. We install work that holds up through all of it.',
        'From weather-sealed windows to moisture-managed bathrooms, and from durable siding to secure entry systems, every installation is designed to reduce maintenance risk and preserve long-term property value.',
        'Our factory-trained crews deliver clean, reliable installs backed by a lifetime warranty, so your Piseco camp is ready every time you come back up.',
      ],
    },
    featuredProject: {
      title: 'A Family Camp on Moffitt Beach Road',
      location: 'Speculator, NY',
      homeowner: 'Scott & Ellen',
      homeownerFrom: 'Clinton, NY',
      scope: ['Replacement Windows', 'Picture Window', 'Exterior Trim Wrap'],
      intro: [
        'This camp has looked out over the water since 1968. The view never changed — but the windows framing it had aged out, with tired seals and bulky frames that chopped the shoreline into pieces.',
        'We set a wide replacement window into the lakeside wall and wrapped the exterior trim in maintenance-free capping. The sightline from the dining table opened right up, and the camp is sealed and ready for another run of Adirondack seasons.',
      ],
      comparisons: [
        {
          label: 'The Lakeside Elevation',
          before: {
            src: '/images/projects/leuthauser-speculator/exterior-before.jpg',
            alt: 'Front of the green lakeside camp before the project, showing the original window and weathered painted wood trim',
            caption: 'Original window and weathered painted trim',
          },
          after: {
            src: '/images/projects/leuthauser-speculator/exterior-after.jpg',
            alt: 'The same camp elevation after installation, with a new white replacement window and clean wrapped trim',
            caption: 'New window set into fresh, maintenance-free trim',
          },
        },
        {
          label: 'From the Dining Table',
          before: {
            src: '/images/projects/leuthauser-speculator/interior-before.jpg',
            alt: 'Interior view toward the lake before the project, with heavy window frames interrupting the water view',
            caption: 'Heavy frames breaking up the water view',
          },
          after: {
            src: '/images/projects/leuthauser-speculator/interior-after.jpg',
            alt: 'Interior view toward the lake after the project, with a wide unbroken sightline to the shoreline and docks',
            caption: 'A clean, wide sightline straight to the water',
          },
        },
      ],
    },
    successStories: [
      {
        title: 'Cabin Comfort Upgrade',
        homeowner: 'The Reynolds Family',
        project: 'Window and Door Package',
        description:
          'Their seasonal cabin had drafts and inconsistent indoor temperatures, making shoulder seasons uncomfortable.',
        result:
          'The new windows and doors made a huge difference immediately. The cabin stays comfortable and feels far more secure.',
        timeframe: '2 days',
      },
      {
        title: 'One-Day Bathroom Refresh',
        homeowner: 'Elaine Foster',
        project: 'Bathroom Remodel',
        description:
          'An outdated bath needed an upgrade that could stand up to heavy summer use and winter downtime.',
        result:
          'The remodel is beautiful, easy to maintain, and exactly what we needed for a seasonal property.',
        timeframe: '1 day',
      },
    ],
    localFeatures: [
      {
        title: 'Seasonal Property Ownership',
        description:
          'Many homes in Piseco are part-time retreats that sit vacant for stretches of the year.',
        connection:
          'We install long-life systems designed to protect homes during occupancy and vacancy alike.',
      },
      {
        title: 'Mountain Weather Exposure',
        description:
          'Temperature swings, wind, and precipitation can accelerate wear on exterior materials.',
        connection:
          'Our weatherproof products and installation methods are selected for durability in Adirondack conditions.',
      },
      {
        title: 'Investment Preservation',
        description:
          'Adirondack properties are long-term family investments that need dependable protection.',
        connection:
          'We focus on reliable systems and lifetime-backed workmanship to help preserve property value.',
      },
    ],
  };

  return (
    <>
      <StructuredData type="townPage" townName="Piseco" townSlug="piseco" />
      <TownFAQSchema townName="Piseco" townSlug="piseco" />
      <TownTemplate townData={pisecoData} />
    </>
  );
}
