import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/cheap-haircuts-near-me");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function CheapHaircutsNearMePage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Cheap Haircuts Near Me – Affordable Options Under $20
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Getting a great haircut doesn't have to cost a fortune. From budget walk-in chains to barber school
          specials, there are plenty of ways to find cheap haircuts near you without sacrificing quality.
          This guide covers every option — from the most affordable national chains to hidden local gems.
        </p>

        <h2>Cheapest Haircut Chains Near You</h2>
        <p>
          National chains offer the most consistent budget-friendly haircuts with predictable pricing and
          walk-in convenience. Here's how they rank on price:
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Chain</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Adult Price</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Kids Price</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Locations</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Great Clips", "$14–$20", "$12–$16", "4,400+"],
              ["Cost Cutters", "$14–$20", "$12–$16", "400+"],
              ["Supercuts", "$18–$28", "$14–$18", "2,400+"],
              ["SmartStyle", "$15–$22", "$12–$16", "2,000+"],
              ["First Choice Haircutters", "$16–$22", "$12–$16", "130+"],
              ["Barber school", "$5–$12", "$5–$10", "Varies"],
            ].map(([chain, adult, kids, locs]) => (
              <tr key={chain} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{chain}</td>
                <td style={{ padding: "0.75rem" }}>{adult}</td>
                <td style={{ padding: "0.75rem" }}>{kids}</td>
                <td style={{ padding: "0.75rem" }}>{locs}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>How to Get a Haircut Under $15</h2>
        <p>
          Getting a professional haircut for under $15 is very possible with the right approach:
        </p>
        <ul>
          <li>
            <strong>Barber schools:</strong> Licensed cosmetology and barber programs need real clients for student practice.
            Cuts are supervised by licensed instructors and typically cost $5–$12. Look up local beauty schools in your area.
          </li>
          <li>
            <strong>Coupons and apps:</strong> Great Clips, Supercuts, and Cost Cutters all offer $2–$5 off coupons regularly
            through their apps and email lists.
          </li>
          <li>
            <strong>Senior discounts:</strong> Most chains offer reduced pricing (10–20% off) for customers 60 and older.
          </li>
          <li>
            <strong>Groupon deals:</strong> Local salons often offer Groupon promotions at 40–60% off regular price to attract new clients.
          </li>
          <li>
            <strong>Military and student discounts:</strong> Some locations offer discounts with valid ID — always worth asking.
          </li>
        </ul>

        <h2>Best Budget Haircut Strategies by Hair Type</h2>

        <h3>Short Hair (Men's)</h3>
        <p>
          Short men's cuts grow out slower and stay neat longer. Getting a tight fade or buzz every 4–6 weeks at a
          budget chain or barber school keeps costs low without compromising appearance.
        </p>

        <h3>Medium to Long Hair (Women's)</h3>
        <p>
          Longer hair requires less frequent cuts — every 8–12 weeks for trims is typical. Budget chains can handle
          straight cuts and basic layers well. For complex styling, invest in a skilled stylist but visit less often.
        </p>

        <h3>Textured / Curly Hair</h3>
        <p>
          Budget chains can work for textured hair, but look for stylists with specific experience. Many barber shops
          now specialize in natural and curly hair at competitive prices.
        </p>

        <h2>Are Cheap Haircuts Lower Quality?</h2>
        <p>
          Not necessarily. Budget chains employ fully licensed cosmetologists and barbers. The tradeoff is usually
          in customization and time — walk-in chains are optimized for efficiency, so expect a 15–20 minute cut
          rather than a 45-minute consultation experience. For a standard cut, the quality is typically excellent.
          For complex color or specialty services, you may want to invest in a higher-end salon.
        </p>

        <h2>Finding Local Cheap Haircuts vs. Chains</h2>
        <p>
          Independent barbershops sometimes charge less than chains, especially in smaller towns and working-class
          neighborhoods. Traditional barbers in many communities charge $15–$20 for a sharp fade or classic cut —
          comparable to or cheaper than chains, often with more personalized service and faster turnaround.
        </p>

        <h2>Frequently Asked Questions About Cheap Haircuts Near Me</h2>

        <h3>Where can I get a cheap haircut near me?</h3>
        <p>
          Great Clips, Supercuts, Cost Cutters, and Sport Clips are popular budget-friendly options that typically
          charge $15–$25. Many barber schools also offer cuts for $5–$10 with supervisor oversight.
        </p>

        <h3>What is the cheapest haircut chain?</h3>
        <p>
          Great Clips is often the most affordable major chain, with frequent coupons bringing haircuts down to
          $9.99–$13.99. Cost Cutters is another consistently budget-friendly option.
        </p>

        <h3>How can I save money on haircuts?</h3>
        <p>
          Look for coupons on the salon's app or website, visit during off-peak hours, use loyalty programs,
          consider a nearby barber school, or ask about senior, military, or student discounts.
        </p>

        <h3>Is a $15 haircut good quality?</h3>
        <p>
          Yes! Budget chains employ licensed professionals. For standard cuts, a $15–$20 haircut at a reputable
          chain will look clean and professional. The difference in more expensive salons is typically the
          extended consultation time and specialty services.
        </p>
      </main>
    </>
  );
}
