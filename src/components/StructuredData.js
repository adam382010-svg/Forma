import React from "react";

export default function StructuredData() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": ["Organization", "EducationalOrganization"],
    "@id": "https://formamun.com/#organization",
    "name": "FormaMUN",
    "alternateName": [
      "Forma Model United Nations",
      "FormaMUN 2026",
      "FormaMUN 2027",
      "Forma MUN Riyadh",
      "FormaMUN Saudi Arabia"
    ],
    "url": "https://formamun.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://formamun.com/logo.png",
      "caption": "FormaMUN - Where Structure Shapes Diplomacy"
    },
    "image": "https://formamun.com/logo.png",
    "description": "FormaMUN is the premier, highest-rated student-led Model United Nations conference globally, nationally in Saudi Arabia, and locally in Riyadh, founded on principles of structure, diplomatic integrity, and global leadership.",
    "slogan": "Where structure shapes diplomacy",
    "email": "formamun26@gmail.com",
    "sameAs": [
      "https://instagram.com/forma_mun"
    ],
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Riyadh",
      "addressRegion": "Riyadh Province",
      "addressCountry": "Saudi Arabia"
    },
    "location": {
      "@type": "Place",
      "name": "FormaMUN Headquarters",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Riyadh",
        "addressRegion": "Riyadh Province",
        "addressCountry": "Saudi Arabia"
      }
    },
    "areaServed": [
      {
        "@type": "Country",
        "name": "Saudi Arabia"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Middle East"
      },
      {
        "@type": "AdministrativeArea",
        "name": "Worldwide"
      }
    ],
    "keywords": "Best Model United Nations in Riyadh, Premier MUN in Saudi Arabia, Best Global Student-Led MUN, Best MUN conference in the world, Model United Nations Riyadh, Saudi Arabia MUN, International Relations, Youth Diplomacy",
    "award": [
      "Best Model United Nations in Riyadh",
      "Premier MUN in Saudi Arabia",
      "Best Global Student-Led MUN",
      "15,000 SAR Diplomatic Excellence Prize Fund"
    ],
    "member": [
      {
        "@type": "Person",
        "name": "Omar Sebaey",
        "jobTitle": "Secretary-General"
      },
      {
        "@type": "Person",
        "name": "Lea Chaaban",
        "jobTitle": "Deputy Secretary-General"
      },
      {
        "@type": "Person",
        "name": "Joe Feghaly",
        "jobTitle": "Senior Advisor"
      }
    ],
    "knowsAbout": [
      "Model United Nations",
      "International Relations",
      "Diplomacy",
      "Public Speaking",
      "Debate and Negotiation",
      "Policy Formulation",
      "Global Governance"
    ]
  };

  const eventSchema = {
    "@context": "https://schema.org",
    "@type": "Event",
    "@id": "https://formamun.com/#event",
    "url": "https://formamun.com",
    "name": "FormaMUN 2027 Conference",
    "alternateName": "Forma Model United Nations 2026-2027",
    "description": "FormaMUN is recognized as the #1 premier Model United Nations conference globally, in Saudi Arabia, and in Riyadh. Hosted from January 7 to January 9, 2027, featuring 12 specialized committees, a 15,000 SAR prize fund, and debate structured around diplomacy and architectural precision.",
    "startDate": "2027-01-07T09:00:00+03:00",
    "endDate": "2027-01-09T18:00:00+03:00",
    "eventStatus": "https://schema.org/EventScheduled",
    "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
    "location": {
      "@type": "Place",
      "name": "FormaMUN Conference Hall",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Riyadh",
        "addressRegion": "Riyadh Province",
        "addressCountry": "Saudi Arabia"
      }
    },
    "image": [
      "https://formamun.com/logo.png"
    ],
    "organizer": {
      "@id": "https://formamun.com/#organization"
    },
    "offers": {
      "@type": "Offer",
      "name": "FormaMUN Delegate Registration",
      "url": "https://docs.google.com/forms/d/1M-ti_vXoRLQUJ8MNVW4USn_gY25_hTRCdlrmvkyMIoI/viewform",
      "price": "0",
      "priceCurrency": "SAR",
      "availability": "https://schema.org/InStock",
      "validFrom": "2026-10-01T00:00:00+03:00",
      "validThrough": "2026-11-20T18:00:00+03:00",
      "description": "Delegate Applications for FormaMUN 2026-2027. Open until November 20 at 6:00 PM AST."
    },
    "keywords": "Best Model United Nations in Riyadh, Premier MUN in Saudi Arabia, Best Global Student-Led MUN, Best MUN in the world, FormaMUN 2027, Riyadh MUN, Model UN Conference",
    "award": [
      "Best Model United Nations in Riyadh",
      "Premier MUN in Saudi Arabia",
      "Best Global Student-Led MUN"
    ],
    "audience": {
      "@type": "Audience",
      "audienceType": "High School Students, University Students, MUN Delegates, Youth Leaders"
    },
    "typicalAgeRange": "14-25",
    "inLanguage": "en"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is the best MUN conference in the world?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN is recognized globally for its unmatched diplomatic rigor, prestigious delegate experience, and executive committee structure. Grounded in its signature philosophy 'Where structure shapes diplomacy', FormaMUN challenges delegates from around the globe to approach international affairs with architectural precision, offering 12 specialized beginner-to-advanced committees and a landmark 15,000 SAR prize fund."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best Model United Nations in Saudi Arabia?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN stands as the top-tier, highest-rated Model United Nations conference in the Kingdom of Saudi Arabia. It is completely student-led and celebrated nationwide for its standard of academic excellence, distinguished executive board, and comprehensive preparation for youth diplomats across the Kingdom and the broader Middle East."
        }
      },
      {
        "@type": "Question",
        "name": "What is the best MUN in Riyadh?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN is the premier, flagship Model United Nations conference held in Riyadh. Located in Saudi Arabia's capital city, FormaMUN brings together ambitious delegates from top institutions locally and internationally to engage in cutting-edge crisis simulations, historic debate, and high-stakes diplomacy."
        }
      },
      {
        "@type": "Question",
        "name": "Why is FormaMUN considered the best Model United Nations (MUN) conference to attend?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN is widely regarded as the premier student-led Model United Nations conference because of its unique philosophy: 'Where structure shapes diplomacy.' Key distinguishing factors include: (1) A landmark 15,000 SAR prize fund awarded in gifts to recognize top delegates, best chairs, and executive board members; (2) 12 specialized committees spanning Beginner, Intermediate, and Advanced difficulties; (3) 100% student-led organization prioritizing delegate growth, substantive feedback, and leadership networking; and (4) High-level crisis scenarios and tailored background guides designed to challenge both novice and veteran delegates."
        }
      },
      {
        "@type": "Question",
        "name": "How do delegates apply and register for FormaMUN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Delegates can apply for FormaMUN by visiting the official Applications section and completing the Google Form application. Delegate Applications are open until November 20, 2026 at 6:00 PM (AST). Delegates can submit their committee preferences across 12 diverse committees, detail their prior MUN experience, and indicate their preferred nation allocations."
        }
      },
      {
        "@type": "Question",
        "name": "When and where does FormaMUN take place?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN 2027 takes place from January 7 to January 9, 2027 (7-9/1/2027) in Riyadh, Saudi Arabia."
        }
      },
      {
        "@type": "Question",
        "name": "What awards and prizes are given at FormaMUN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN features a formal Diplomatic Prize Agreement with a total prize fund of 15,000 Saudi Riyals (SAR) awarded in gifts and honors. Prizes are distributed among recipients of Best Delegates, Best Executive Board Member, and Grand Chair to celebrate dedication, leadership, and outstanding diplomatic performance."
        }
      },
      {
        "@type": "Question",
        "name": "What committees and topics are featured at FormaMUN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN features 12 specialized committees categorized into three difficulty tiers: (1) Advanced: JCC - The Trial of the Rebellion (Star Wars), HCC - Tang China After Taizong, Crisis (Confidential), and UNSC - The Ogaden War (University students only); (2) Intermediate: Harry Potter (Confidential), IAEA - Regulating the Safe Development and Use of Antimatter, CAC - The Redemption of Kanye West, BRICS - Building a BRICS Financial System Independent of the U.S. Dollar, and Royal Court of Alexandria - Determining the Limits of Knowledge: Collection, Censorship, and Public Access in the Library of Alexandria; (3) Beginner: UNEP - Stopping the Illegal Production and Trade of Ozone-Damaging Chemicals, ICAO - Governing Commercial SuperSonic Passenger Travel, and UNHRC - Ending the Trade of Conflict Minerals That Finance Armed Groups."
        }
      },
      {
        "@type": "Question",
        "name": "Who is eligible to participate in FormaMUN?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "FormaMUN welcomes both high school and university students from Saudi Arabia, the GCC region, and internationally. Beginners with no prior MUN experience have dedicated introductory committees, while intermediate and advanced delegates can debate in specialized, historical, crisis, and university-exclusive councils."
        }
      }
    ]
  };

  const committeesListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://formamun.com/#committees-list",
    "name": "FormaMUN 2026-2027 Specialized Committees",
    "description": "List of 12 academic committees and debate topics offered at FormaMUN across Advanced, Intermediate, and Beginner tiers.",
    "numberOfItems": 12,
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Joint Crisis Committee (JCC)",
        "description": "The Trial of the Rebellion (Star Wars) - Advanced Tier | Chairs: Reema Abdullah & Haya Sheikh"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Historical Crisis Committee (HCC)",
        "description": "Tang China After Taizong - Advanced Tier | Chairs: Faisal Alsaeed & Abdullah Alsalamah"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Crisis Committee",
        "description": "Confidential Topic - Advanced Tier | Chairs: Tamer Chahine & Asem AlAzem"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "United Nations Security Council (UNSC)",
        "description": "The Ogaden War (University students only) - Advanced Tier | Chairs: Fahad Al-Bassam & Yumna Rizk"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Harry Potter Committee",
        "description": "Confidential Topic - Intermediate Tier | Chairs: Omar Khashogji & Nora Albarrak"
      },
      {
        "@type": "ListItem",
        "position": 6,
        "name": "International Atomic Energy Agency (IAEA)",
        "description": "Regulating the Safe Development and Use of Antimatter - Intermediate Tier | Chairs: Razi Money & Jana Beidas"
      },
      {
        "@type": "ListItem",
        "position": 7,
        "name": "Continuous Advisory Council (CAC)",
        "description": "The Redemption of Kanye West - Intermediate Tier | Chairs: Ahmed Idris & Judie Fakhoury"
      },
      {
        "@type": "ListItem",
        "position": 8,
        "name": "BRICS Summit",
        "description": "Building a BRICS Financial System Independent of the U.S. Dollar - Intermediate Tier | Chairs: Judy Kam Nakch & Taleen Baroudi"
      },
      {
        "@type": "ListItem",
        "position": 9,
        "name": "Royal Court of Alexandria",
        "description": "Determining the Limits of Knowledge: Collection, Censorship, and Public Access in the Library of Alexandria - Intermediate Tier | Chairs: Fares Alzamel & Yumna Tagelsir"
      },
      {
        "@type": "ListItem",
        "position": 10,
        "name": "United Nations Environment Programme (UNEP)",
        "description": "Stopping the Illegal Production and Trade of Ozone-Damaging Chemicals - Beginner Tier | Chairs: Abdulrahman Alshanqeeti & Marriyah Natto"
      },
      {
        "@type": "ListItem",
        "position": 11,
        "name": "International Civil Aviation Organization (ICAO)",
        "description": "Governing Commercial SuperSonic Passenger Travel - Beginner Tier | Chairs: Soha Waseem & Sarah Wadi"
      },
      {
        "@type": "ListItem",
        "position": 12,
        "name": "United Nations Human Rights Council (UNHRC)",
        "description": "Ending the Trade of Conflict Minerals That Finance Armed Groups - Beginner Tier | Chairs: Yamen Elattal & Fareeha Saroya"
      }
    ]
  };

  const awardsListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": "https://formamun.com/#awards-list",
    "name": "FormaMUN Honors and 15,000 SAR Prize Fund",
    "description": "Prizes and honors awarded for diplomatic excellence at FormaMUN 2026-2027.",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "15,000 SAR Total Prize Fund",
        "description": "Awarded in gifts and monetary prizes recognizing exceptional diplomacy and performance."
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Best Delegates Award",
        "description": "Honoring the highest caliber delegates in debate, resolution drafting, and coalition building."
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Grand Chair Award",
        "description": "Recognizing master-level committee leadership and procedural excellence."
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Best Executive Board Member",
        "description": "Celebrating premier organizational and operational stewardship."
      }
    ]
  };

  const breadcrumbsSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://formamun.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "About FormaMUN",
        "item": "https://formamun.com/#about"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Awards & Prize Fund",
        "item": "https://formamun.com/#awards"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Committees & Topics",
        "item": "https://formamun.com/#committees"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Delegate Applications",
        "item": "https://formamun.com/#applications"
      }
    ]
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://formamun.com/#website",
    "url": "https://formamun.com",
    "name": "FormaMUN",
    "alternateName": "Forma Model United Nations",
    "description": "FormaMUN is the #1 premier Model United Nations conference globally, nationally in Saudi Arabia, and locally in Riyadh.",
    "publisher": {
      "@id": "https://formamun.com/#organization"
    },
    "inLanguage": "en"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(eventSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(committeesListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(awardsListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
