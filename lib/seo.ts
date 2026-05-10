export interface SEOConfig {
  title: string;
  description: string;
  keywords: string[];
  canonical: string;
  schema: object[];
}

const BASE_URL = "https://haircut.bot";

export const SEO_PAGES: Record<string, SEOConfig> = {
  home: {
    title: "Haircut.Bot – Find Cheap Haircuts, Walk-In Salons & Supercuts Near You",
    description:
      "Haircut.Bot helps you find affordable haircuts near you instantly. Compare Supercuts prices, grab coupons, and book walk-in appointments for men, women & kids.",
    keywords: [
      "haircut near me",
      "cheap haircuts near me",
      "walk in haircuts",
      "supercuts near me",
    ],
    canonical: BASE_URL,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Haircut.Bot",
        url: BASE_URL,
        description:
          "Find affordable haircuts, Supercuts locations, prices and coupons near you.",
        potentialAction: {
          "@type": "SearchAction",
          target: `${BASE_URL}/haircut-near-me?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Haircut.Bot",
        url: BASE_URL,
        description: "Directory of haircut salons, prices and coupons.",
        serviceType: "Hair Salon Directory",
      },
    ],
  },

  "/haircut-near-me": {
    title: "Haircut Near Me – Find Local Salons Open Now | Haircut.Bot",
    description:
      "Looking for a haircut near you? Use Haircut.Bot to find walk-in and appointment salons in your area. Compare prices, read reviews and get directions instantly.",
    keywords: [
      "haircut near me",
      "hair salons near me",
      "barber near me",
      "haircut open now",
      "local haircut",
    ],
    canonical: `${BASE_URL}/haircut-near-me`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How do I find a haircut near me?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Use Haircut.Bot to search by zip code or city. We list salons, barbershops and chain locations like Supercuts open near you right now.",
            },
          },
          {
            "@type": "Question",
            name: "What is the average cost of a haircut near me?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The average haircut costs $15–$35 at walk-in chains like Supercuts or Great Clips. Independent salons may charge $30–$60+.",
            },
          },
          {
            "@type": "Question",
            name: "Are there walk-in haircuts near me?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! Chains like Supercuts, Great Clips, and Sport Clips offer walk-in haircuts with no appointment needed at thousands of locations.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Haircut Near Me – Haircut.Bot",
        url: `${BASE_URL}/haircut-near-me`,
        serviceType: "Hair Salon Locator",
      },
    ],
  },

  "/supercuts-prices": {
    title: "Supercuts Prices 2025 – Full Menu & Service Cost List | Haircut.Bot",
    description:
      "See the full Supercuts price list for 2025. Learn what haircuts, trims, shampoos and color services cost at Supercuts near you before you go.",
    keywords: [
      "supercuts prices",
      "supercuts price list",
      "supercuts haircut cost",
      "supercuts menu prices 2025",
      "how much does supercuts cost",
    ],
    canonical: `${BASE_URL}/supercuts-prices`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does a Supercuts haircut cost in 2025?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A standard adult haircut at Supercuts costs approximately $18–$28 depending on the location. Kids haircuts typically start at $14–$18.",
            },
          },
          {
            "@type": "Question",
            name: "Does Supercuts charge extra for shampooing?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. A shampoo add-on at Supercuts usually costs an extra $5–$10 on top of the base haircut price.",
            },
          },
          {
            "@type": "Question",
            name: "Do Supercuts prices vary by location?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Supercuts prices vary slightly by region. Urban locations and high cost-of-living areas tend to charge a few dollars more.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Supercuts Haircut Service",
        description: "Adult haircut services at Supercuts salons nationwide.",
        offers: {
          "@type": "AggregateOffer",
          lowPrice: "18",
          highPrice: "28",
          priceCurrency: "USD",
        },
      },
    ],
  },

  "/supercuts-locations": {
    title: "Supercuts Locations Near Me – Find a Supercuts Salon | Haircut.Bot",
    description:
      "Find Supercuts locations near you. Search by city or zip code to see hours, addresses, and directions to the nearest Supercuts salon.",
    keywords: [
      "supercuts locations",
      "supercuts near me",
      "find a supercuts",
      "supercuts hours",
      "supercuts address",
    ],
    canonical: `${BASE_URL}/supercuts-locations`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How many Supercuts locations are there?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Supercuts has over 2,400 locations across the United States, making it one of the largest hair salon chains in the country.",
            },
          },
          {
            "@type": "Question",
            name: "What are typical Supercuts hours?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most Supercuts locations are open Monday–Friday 9am–9pm, Saturday 9am–7pm, and Sunday 10am–6pm. Hours may vary by location.",
            },
          },
          {
            "@type": "Question",
            name: "Does Supercuts accept walk-ins?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! All Supercuts locations accept walk-in customers. You can also check in online to save your spot before you arrive.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        name: "Supercuts",
        url: `${BASE_URL}/supercuts-locations`,
        description: "Find Supercuts hair salon locations near you.",
        hasMap: "https://www.supercuts.com/salons.html",
        serviceType: "Hair Salon",
      },
    ],
  },

  "/cheap-haircuts-near-me": {
    title: "Cheap Haircuts Near Me – Affordable Salons Under $20 | Haircut.Bot",
    description:
      "Find cheap haircuts near you starting as low as $10. Compare prices from Great Clips, Supercuts, Cost Cutters and local barbers to get the best deal.",
    keywords: [
      "cheap haircuts near me",
      "affordable haircuts near me",
      "haircuts under $20",
      "cheap barber near me",
      "budget haircut",
    ],
    canonical: `${BASE_URL}/cheap-haircuts-near-me`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Where can I get a cheap haircut near me?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Great Clips, Supercuts, Cost Cutters, and Sport Clips are popular budget-friendly options that typically charge $15–$25. Many barber schools also offer cuts for $5–$10.",
            },
          },
          {
            "@type": "Question",
            name: "What is the cheapest haircut chain?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Great Clips is often the most affordable major chain, with frequent coupons bringing haircuts down to $9.99–$13.99. Cost Cutters is another budget-friendly option.",
            },
          },
          {
            "@type": "Question",
            name: "How can I save money on haircuts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Look for coupons on the salon's app or website, visit during off-peak hours, use loyalty programs, or consider a nearby barber school for deeply discounted professional cuts.",
            },
          },
        ],
      },
    ],
  },

  "/walk-in-haircuts": {
    title: "Walk-In Haircuts Near Me – No Appointment Needed | Haircut.Bot",
    description:
      "Find walk-in haircut salons open now near you. No appointment needed. See which barbershops and salons take walk-ins today.",
    keywords: [
      "walk in haircuts",
      "walk in haircut near me",
      "no appointment haircut",
      "walk in barber near me",
      "haircut no appointment",
    ],
    canonical: `${BASE_URL}/walk-in-haircuts`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which haircut chains accept walk-ins?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Great Clips, Supercuts, Sport Clips, Cost Cutters, and Fantastic Sams all offer walk-in haircuts with no appointment required.",
            },
          },
          {
            "@type": "Question",
            name: "What is the best time to walk in for a haircut?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Weekday mornings (9am–11am) and early afternoons (1pm–3pm) tend to have the shortest wait times. Avoid Saturdays between 11am–2pm when salons are busiest.",
            },
          },
          {
            "@type": "Question",
            name: "Can I check in online for walk-in haircuts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! Many walk-in chains like Great Clips and Supercuts allow you to check in online via their app to hold your place in line before arriving.",
            },
          },
        ],
      },
    ],
  },

  "/supercuts-coupons": {
    title: "Supercuts Coupons & Deals 2025 – Save on Your Next Haircut | Haircut.Bot",
    description:
      "Find working Supercuts coupons and promo codes for 2025. Get discounts on adult and kids haircuts, shampoos and more at Supercuts locations near you.",
    keywords: [
      "supercuts coupons",
      "supercuts promo code",
      "supercuts discount",
      "supercuts deals 2025",
      "supercuts coupon code",
    ],
    canonical: `${BASE_URL}/supercuts-coupons`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Does Supercuts offer coupons?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes! Supercuts regularly offers coupons through its website, mobile app, email newsletter, and partner sites. Common deals include $2–$5 off haircuts.",
            },
          },
          {
            "@type": "Question",
            name: "How do I get a Supercuts coupon?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Download the Supercuts app, sign up for their email list, or check RetailMeNot and Coupons.com for the latest discount codes.",
            },
          },
          {
            "@type": "Question",
            name: "Does Supercuts have a loyalty program?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, Supercuts has a Supercard loyalty program that rewards frequent customers with discounts after a set number of visits.",
            },
          },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: "Supercuts Haircut Coupon",
        description: "Discount coupons for Supercuts hair salon services.",
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          availability: "https://schema.org/InStock",
          description: "Check current coupons for savings on Supercuts services.",
        },
      },
    ],
  },

  "/mens-haircut-near-me": {
    title: "Men's Haircut Near Me – Best Barbers & Salons for Men | Haircut.Bot",
    description:
      "Find the best men's haircuts near you. Compare prices and styles from local barbershops, Supercuts, Sport Clips and more. Walk-ins welcome.",
    keywords: [
      "mens haircut near me",
      "men's haircut near me",
      "barber shop near me",
      "mens haircut prices",
      "best mens haircut near me",
    ],
    canonical: `${BASE_URL}/mens-haircut-near-me`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does a men's haircut cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Men's haircuts range from $15 at budget chains to $50+ at upscale barbershops. The national average for a men's haircut is around $28.",
            },
          },
          {
            "@type": "Question",
            name: "What's the difference between a barbershop and a salon for men's haircuts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Barbershops specialize in men's cuts, fades, beard trims and straight-razor shaves. Salons offer a wider range of services for all hair types. Barbershops often provide a more tailored experience for men.",
            },
          },
          {
            "@type": "Question",
            name: "Which chains specialize in men's haircuts?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Sport Clips, Roosters Men's Grooming and Floyd's 99 Barbershop specialize in men's haircuts. Supercuts and Great Clips also serve men at more affordable prices.",
            },
          },
        ],
      },
    ],
  },

  "/kids-haircut-near-me": {
    title: "Kids Haircut Near Me – Affordable Children's Hair Salons | Haircut.Bot",
    description:
      "Find kids' haircuts near you at friendly, affordable salons. Prices, reviews and locations for children's hair salons and walk-in options near you.",
    keywords: [
      "kids haircut near me",
      "children's haircut near me",
      "kids hair salon near me",
      "toddler haircut near me",
      "cheap kids haircut",
    ],
    canonical: `${BASE_URL}/kids-haircut-near-me`,
    schema: [
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How much does a kids' haircut cost?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Kids haircuts at walk-in chains cost $12–$18. Specialty kids' salons like Cookie Cutters may charge $20–$30. Many salons offer free or discounted first haircuts for toddlers.",
            },
          },
          {
            "@type": "Question",
            name: "At what age can a child get their first haircut at a salon?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Most salons welcome children from age 1+ for their first haircut. Specialty kids' salons are designed to make the experience fun and comfortable for toddlers.",
            },
          },
          {
            "@type": "Question",
            name: "Which haircut chain is best for kids?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Cookie Cutters Haircuts for Kids and Pigtails & Crewcuts specialize in children. Great Clips and Supercuts also offer affordable kids' cuts at most locations.",
            },
          },
        ],
      },
    ],
  },
};

export function getPageSEO(path: string): SEOConfig {
  return SEO_PAGES[path] || SEO_PAGES.home;
}
