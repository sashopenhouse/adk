import React from 'react';

interface StructuredDataProps {
  type: 'landingPage' | 'townPage';
  townName?: string;
  townSlug?: string;
}

export default function StructuredData({ type, townName, townSlug }: StructuredDataProps) {
  const baseUrl = 'https://www.newyorksash-adirondacks.com';
  
  // Local Business Schema
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${baseUrl}#business`,
    "name": "New York Sash",
    "description": "Replacement windows, siding, entry and patio doors, and one-day bathroom remodels for Adirondack homes and camps. Factory-trained installers, lifetime-backed workmanship.",
    "url": baseUrl,
    "telephone": "+1-315-624-7344",
    "email": "info@newyorksash.com",
    "foundingDate": "1989",
    "slogan": "Windows, baths, siding and doors, installed right the first time.",
    "logo": `${baseUrl}/images/ny-sash-logo.png`,
    "image": `${baseUrl}/images/adk-landscape-hero.jpg`,
    "priceRange": "$$",
    "paymentAccepted": ["Cash", "Credit Card", "Check", "Financing"],
    "currenciesAccepted": "USD",
    "areaServed": [
      {
        "@type": "City",
        "name": "Boonville",
        "addressRegion": "NY"
      },
      {
        "@type": "City", 
        "name": "Old Forge",
        "addressRegion": "NY"
      },
      {
        "@type": "City",
        "name": "Inlet", 
        "addressRegion": "NY"
      },
      {
        "@type": "City",
        "name": "Eagle Bay",
        "addressRegion": "NY"
      },
      {
        "@type": "City",
        "name": "Piseco",
        "addressRegion": "NY"
      },
      {
        "@type": "City",
        "name": "Hinckley",
        "addressRegion": "NY"
      }
    ],
    "serviceArea": {
      "@type": "GeoCircle",
      "geoMidpoint": {
        "@type": "GeoCoordinates", 
        "latitude": 43.8803,
        "longitude": -74.8370
      },
      "geoRadius": "50000"
    },
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Central New York",
      "addressRegion": "NY",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 43.8803,
      "longitude": -74.8370
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "847",
      "bestRating": "5"
    },
    "review": [
      {
        "@type": "Review",
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": "5"
        },
        "author": {
          "@type": "Person", 
          "name": "Sarah Henderson"
        },
        "reviewBody": "Excellent work from start to finish. Our Adirondack home is more comfortable year-round and the lifetime warranty gives us real peace of mind."
      }
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Home Improvement Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Replacement Window Installation",
            "description": "Energy-efficient replacement windows with advanced weather sealing for year-round comfort and lower energy bills."
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Service",
            "name": "One-Day Bathroom Remodeling", 
            "description": "Bathroom installations completed in a single day using moisture-resistant materials built to last."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Vinyl Siding Installation",
            "description": "Low-maintenance siding engineered to handle extreme weather and seasonal exposure."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "Entry & Patio Door Installation",
            "description": "Solid entry and patio doors that seal tight and stay true through Adirondack seasons."
          }
        }
      ]
    }
  };

  // Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Adirondack Window, Siding, Bath & Door Installation",
    "description": "Replacement windows, one-day bathroom remodels, siding, and entry doors for Adirondack homes and camps.",
    "provider": {
      "@id": `${baseUrl}#business`
    },
    "areaServed": {
      "@type": "State",
      "name": "New York",
      "containsPlace": [
        {
          "@type": "City",
          "name": "Boonville"
        },
        {
          "@type": "City", 
          "name": "Old Forge"
        },
        {
          "@type": "City",
          "name": "Inlet"
        },
        {
          "@type": "City",
          "name": "Eagle Bay"
        },
        {
          "@type": "City",
          "name": "Piseco"
        },
        {
          "@type": "City",
          "name": "Hinckley"
        }
      ]
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Home Improvement Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Replacement Windows",
            "category": "Window Installation",
            "description": "Custom replacement windows with advanced weather sealing for North Country homes."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "One-Day Bathrooms",
            "category": "Bathroom Remodeling",
            "description": "One-day moisture-resistant bathroom installations for homes and camps." 
          }
        }
      ]
    }
  };

  // FAQ Schema for landing page
  const faqSchema = {
    "@context": "https://schema.org", 
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can you work on a camp that sits empty part of the year?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. A lot of our Adirondack work is on seasonal camps. We install replacement windows, bathrooms, siding, and entry doors built to stay sound through months of vacancy, so the place opens up ready in the spring."
        }
      },
      {
        "@type": "Question", 
        "name": "What areas in the Adirondacks do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "We install throughout the Adirondack region, including Boonville, Old Forge, Inlet, Eagle Bay, Piseco, and Hinckley. Our factory-trained crews know what Adirondack weather does to a house."
        }
      },
      {
        "@type": "Question",
        "name": "Do you offer a warranty on your work?",
        "acceptedAnswer": {
          "@type": "Answer", 
          "text": "Yes. Every installation comes with our lifetime warranty covering both parts and labor, for as long as you own the home."
        }
      },
      {
        "@type": "Question",
        "name": "Can you work on vacation homes and seasonal properties?", 
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. We do a great deal of work on vacation homes and seasonal camps, and we plan each installation around long stretches of vacancy and hard weather exposure."
        }
      }
    ]
  };

  // Breadcrumb Schema
  const breadcrumbSchema = type === 'townPage' ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList", 
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": baseUrl
      },
      {
        "@type": "ListItem", 
        "position": 2,
        "name": "Adirondack Services",
        "item": baseUrl
      },
      {
        "@type": "ListItem",
        "position": 3, 
        "name": `${townName} Home Improvement`,
        "item": `${baseUrl}/adk/${townSlug}`
      }
    ]
  } : {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home", 
        "item": baseUrl
      }
    ]
  };

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization", 
    "name": "New York Sash",
    "alternateName": "NY Sash",
    "url": baseUrl,
    "logo": `${baseUrl}/images/ny-sash-logo.png`,
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-315-624-7344",
      "contactType": "Customer Service",
      "areaServed": "US",
      "availableLanguage": "English"
    },
    "sameAs": [
      "https://www.facebook.com/newyorksash",
      "https://www.youtube.com/newyorksash"
    ],
    "foundingDate": "1989",
    "numberOfEmployees": {
      "@type": "QuantitativeValue", 
      "value": "100"
    },
    "slogan": "Windows, baths, siding and doors, installed right the first time.",
    "knowsAbout": [
      "Home Improvement",
      "Window Installation", 
      "Bathroom Remodeling",
      "Siding Installation",
      "Door Installation",
      "Adirondack Homes",
      "Seasonal Camp Renovation"
    ]
  };

  const schemas = [
    organizationSchema,
    localBusinessSchema, 
    serviceSchema,
    breadcrumbSchema,
    ...(type === 'landingPage' ? [faqSchema] : [])
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema)
          }}
        />
      ))}
    </>
  );
}