import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/haircut-near-me");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: seo.canonical,
    type: "website",
  },
};

export default function HaircutNearMePage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main
        style={{
          fontFamily: "'Barlow', sans-serif",
          maxWidth: 900,
          margin: "0 auto",
          padding: "2rem 1rem",
        }}
      >
        <h1
          style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: "2.5rem",
            fontWeight: 900,
          }}
        >
          Haircut Near Me – Find Local Salons Open Now
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Need a haircut today? Whether you're looking for a quick trim, a bold
          new style, or an affordable walk-in option, finding the right salon in
          your area has never been easier. From national chains like Supercuts
          and Great Clips to independent barbershops and boutique salons, there
          are hundreds of options waiting for you just around the corner.
        </p>

        <h2>Why Location Matters for a Haircut</h2>
        <p>
          Choosing a salon near you isn't just about convenience — it's about
          finding the right fit. Local barbershops often specialize in specific
          styles (fades, tapers, textured cuts), while chains offer consistency,
          predictable pricing, and easy online check-in. Your best haircut near
          you depends on your hair type, budget, and the style you're after.
        </p>

        <h2>Types of Salons You'll Find Near You</h2>
        <ul>
          <li>
            <strong>Walk-in hair chains:</strong> Great Clips, Supercuts, Cost
            Cutters — affordable, fast, no appointment needed.
          </li>
          <li>
            <strong>Barber shops:</strong> Specialized in men's cuts, fades, and
            beard grooming. Often $20–$40.
          </li>
          <li>
            <strong>Full-service salons:</strong> Offer cuts, color, treatments.
            Prices vary widely.
          </li>
          <li>
            <strong>Kids' salons:</strong> Cookie Cutters, Pigtails & Crewcuts —
            designed for children's comfort.
          </li>
          <li>
            <strong>Barber schools:</strong> Deep discounts (often $5–$10) for
            cuts by supervised students.
          </li>
        </ul>

        <h2>Average Haircut Prices Near You</h2>
        <p>
          Haircut prices in the United States vary by region, salon type, and
          service. Here's a general breakdown:
        </p>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            margin: "1rem 0",
          }}
        >
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th
                style={{
                  padding: "0.75rem",
                  textAlign: "left",
                  borderBottom: "2px solid #ddd",
                }}
              >
                Salon Type
              </th>
              <th
                style={{
                  padding: "0.75rem",
                  textAlign: "left",
                  borderBottom: "2px solid #ddd",
                }}
              >
                Typical Price Range
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Budget chain (Great Clips, Cost Cutters)", "$12 – $18"],
              ["Mid-tier chain (Supercuts, Sport Clips)", "$18 – $28"],
              ["Independent barbershop", "$25 – $45"],
              ["Upscale salon", "$45 – $90+"],
              ["Barber school", "$5 – $12"],
              ["Kids' specialty salon", "$18 – $30"],
            ].map(([type, price]) => (
              <tr key={type} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem" }}>{type}</td>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>How to Find the Best Haircut Near Me</h2>
        <ol>
          <li>
            <strong>Search by zip code</strong> — Use Haircut.Bot or Google Maps
            to find salons within a few miles.
          </li>
          <li>
            <strong>Check reviews</strong> — Look at recent Google and Yelp
            reviews for consistency and style quality.
          </li>
          <li>
            <strong>Compare prices</strong> — Many chains list prices online.
            Independent shops may require a call.
          </li>
          <li>
            <strong>Look for coupons</strong> — Apps like Great Clips and
            Supercuts frequently offer $2–$5 off promotions.
          </li>
          <li>
            <strong>Check wait times</strong> — Apps from major chains show live
            wait times so you can plan your visit.
          </li>
        </ol>

        <h2>Walk-In vs. Appointment Haircuts Near You</h2>
        <p>
          Walk-in salons like Supercuts and Great Clips are ideal when you need
          a haircut today without planning ahead. Appointment-based salons let
          you reserve your preferred stylist and avoid waiting — worth it if you
          have a specific style in mind or want the same person who knows your
          hair.
        </p>
        <p>
          Many modern salons now offer hybrid options: you can check in online
          for a walk-in slot, giving you the flexibility of a walk-in with the
          efficiency of an appointment.
        </p>

        <h2>Tips for Getting a Great Haircut Near You</h2>
        <ul>
          <li>
            Bring reference photos — stylists love visual examples of what you
            want.
          </li>
          <li>
            Be specific about length — use inches or guard numbers for clippers.
          </li>
          <li>
            Visit midweek mornings for the shortest wait times at walk-in
            locations.
          </li>
          <li>Tip your stylist — 15–20% is standard, even at budget chains.</li>
          <li>
            Ask about their specialty — some stylists excel at specific textures
            or styles.
          </li>
        </ul>

        <h2>Frequently Asked Questions About Haircuts Near Me</h2>

        <h3>How do I find a haircut near me?</h3>
        <p>
          Use Haircut.Bot to search by zip code or city. We list salons,
          barbershops and chain locations like Supercuts open near you right
          now, complete with prices, hours and directions.
        </p>

        <h3>What is the average cost of a haircut near me?</h3>
        <p>
          The average haircut costs $15–$35 at walk-in chains like Supercuts or
          Great Clips. Independent salons may charge $30–$60+, and upscale
          boutique shops can reach $90 or more.
        </p>

        <h3>Are there walk-in haircuts near me?</h3>
        <p>
          Yes! Chains like Supercuts, Great Clips, and Sport Clips offer walk-in
          haircuts with no appointment needed at thousands of locations
          nationwide.
        </p>

        <h3>What is the best hair salon near me?</h3>
        <p>
          The best salon near you depends on your needs. For speed and price, go
          with a chain. For personalized service and specialty styles, find a
          local barbershop or boutique salon with strong reviews.
        </p>
      </main>
    </>
  );
}
