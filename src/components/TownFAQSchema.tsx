import React from 'react';

interface TownFAQProps {
  townName: string;
  townSlug: string;
}

export default function TownFAQSchema({ townName, townSlug }: TownFAQProps) {
  const faqsByTown: Record<string, any> = {
    boonville: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do your windows hold up in harsh North Country winters?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We install replacement windows with advanced sealing, durable siding, and solid entry doors rated for temperatures from -20°F to 90°F. The work holds up whether you are in the house daily or away for the season."
          }
        },
        {
          "@type": "Question",
          "name": "Do you service vacation homes in the Boonville area?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We do a lot of work on vacation homes and seasonal camps, including moisture-resistant bathroom remodels and exterior siding planned around long absences."
          }
        },
        {
          "@type": "Question",
          "name": "What makes your bathroom remodels moisture-resistant?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We use moisture-barrier materials chosen for North Country humidity swings. Our one-day bathroom installations are built to handle temperature changes year-round."
          }
        }
      ]
    },
    'old-forge': {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What do you install on lakefront homes in Old Forge?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Replacement windows, humidity-resistant bathrooms, and weather-grade siding chosen for lakefront exposure — built to handle ice, lake effect storms, and seasonal humidity."
          }
        },
        {
          "@type": "Question",
          "name": "Can you work on recreational properties with heavy seasonal use?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. Plenty of Old Forge homes host a crowd all summer and sit empty all winter, and we plan the work around that pattern."
          }
        },
        {
          "@type": "Question",
          "name": "Can you fit larger windows to open up a lake view?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We size and place replacement windows to open up a lake view without giving up energy efficiency — picture windows and mulled units are a common choice here."
          }
        }
      ]
    },
    inlet: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What services do you offer in Inlet?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Replacement windows, waterproof bathroom remodels, premium siding, and entry doors. We work in premium product lines and take care with the trim detail so the finish suits the house."
          }
        },
        {
          "@type": "Question",
          "name": "How do you plan work around a home that sits empty for months?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We combine windows, siding, doors, and baths into one scheduled project so the house is not torn up for months, and we seal everything to sit sound through a long vacancy."
          }
        },
        {
          "@type": "Question",
          "name": "Do you handle whole-home projects?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We regularly combine windows, bathrooms, siding, and doors into a single project on one schedule for lakefront homes."
          }
        }
      ]
    },
    'eagle-bay': {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How do you handle installations in remote Eagle Bay locations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We plan around limited access and short weather windows. Our crews regularly install at camps well off the main road, and we stage materials so the job gets done in one trip."
          }
        },
        {
          "@type": "Question",
          "name": "Can you update an older camp without losing its character?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We handle restoration work that keeps the original look intact while bringing weather performance and energy efficiency up to date."
          }
        },
        {
          "@type": "Question",
          "name": "What makes your Eagle Bay installations different?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every Eagle Bay project includes thorough weather sealing and our lifetime warranty. We plan carefully for remote sites where a return trip for a small fix is not practical."
          }
        }
      ]
    },
    piseco: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Do you work on seasonal homes in Piseco?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We regularly install windows, bathrooms, siding, and doors for seasonal Piseco camps, with work built to hold up through both occupied and vacant months."
          }
        },
        {
          "@type": "Question",
          "name": "How do your installations handle Piseco mountain weather?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We use weather-sealed windows, moisture-resistant bathroom materials, durable siding, and solid entry doors selected for Adirondack temperature swings, wind, and precipitation."
          }
        },
        {
          "@type": "Question",
          "name": "Do your Piseco installations include warranty coverage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Every installation includes lifetime-backed coverage on parts and labor, for as long as you own the home."
          }
        }
      ]
    },
    hinckley: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What services do you provide in Hinckley?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We install replacement windows, bathroom remodels, exterior siding, and entry doors throughout Hinckley and the surrounding reservoir communities."
          }
        },
        {
          "@type": "Question",
          "name": "Can you handle both full-time and seasonal homes in Hinckley?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Absolutely. We tailor each installation to the property use pattern, ensuring reliable performance for daily occupancy and extended vacancy periods."
          }
        },
        {
          "@type": "Question",
          "name": "How do your upgrades help long-term home value?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Our products are chosen for durability, comfort, and low maintenance in Adirondack conditions, helping preserve home performance and long-term value."
          }
        }
      ]
    }
  };

  const faqSchema = faqsByTown[townSlug];
  
  if (!faqSchema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(faqSchema)
      }}
    />
  );
}