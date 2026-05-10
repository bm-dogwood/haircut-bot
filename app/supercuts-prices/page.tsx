import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/supercuts-prices");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function SupercutsPricesPage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Supercuts Prices 2025 – Full Service Menu & Cost Guide
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Supercuts is one of the most popular walk-in hair salon chains in the United States, known for consistent quality,
          convenient locations, and affordable prices. This guide covers the full Supercuts price list for 2025, including
          haircuts, add-ons, and specialty services so you know exactly what to expect before you walk in.
        </p>

        <h2>Supercuts Haircut Prices 2025</h2>
        <p>
          Supercuts prices vary slightly by location and region, but here are the typical ranges you'll find at most
          Supercuts salons across the country:
        </p>

        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Service</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Price Range</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Adult Haircut", "$18 – $28"],
              ["Senior Haircut (60+)", "$15 – $22"],
              ["Kids' Haircut (under 10)", "$14 – $18"],
              ["Bang Trim", "$6 – $10"],
              ["Neck Trim / Outline", "$6 – $10"],
              ["Shampoo Add-On", "$5 – $10"],
              ["Color / Highlights", "$45 – $85+"],
              ["Perms", "$55 – $100+"],
            ].map(([service, price]) => (
              <tr key={service} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem" }}>{service}</td>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{price}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          * Prices are estimates based on national averages. Your local Supercuts may charge slightly more or less.
          Always confirm pricing with your location before your appointment.
        </p>

        <h2>What's Included in a Supercuts Haircut?</h2>
        <p>
          A standard Supercuts haircut includes a consultation, the cut itself, and a style finish. Depending on the
          service package, it may also include a shampoo and conditioning treatment. Here's what you typically get:
        </p>
        <ul>
          <li>Stylist consultation about desired length and style</li>
          <li>Professional cut with scissors and/or clippers</li>
          <li>Blow-dry and basic styling finish</li>
          <li>Optional shampoo and conditioner (add-on fee)</li>
        </ul>

        <h2>How Supercuts Prices Compare to Competitors</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Chain</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Adult Haircut</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Kids' Haircut</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Supercuts", "$18–$28", "$14–$18"],
              ["Great Clips", "$14–$20", "$12–$16"],
              ["Sport Clips", "$22–$32", "$18–$22"],
              ["Cost Cutters", "$14–$20", "$12–$16"],
              ["Fantastic Sams", "$20–$30", "$16–$20"],
            ].map(([chain, adult, kids]) => (
              <tr key={chain} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{chain}</td>
                <td style={{ padding: "0.75rem" }}>{adult}</td>
                <td style={{ padding: "0.75rem" }}>{kids}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>How to Save Money at Supercuts</h2>
        <ul>
          <li><strong>Use the Supercuts app:</strong> Get exclusive deals and digital coupons when you download and use the app.</li>
          <li><strong>Sign up for email promotions:</strong> Subscribers regularly receive $2–$5 off coupons.</li>
          <li><strong>Supercard loyalty program:</strong> Earn rewards after multiple visits.</li>
          <li><strong>Check Groupon and RetailMeNot:</strong> Third-party coupon sites often carry Supercuts deals.</li>
          <li><strong>Visit during weekday mornings:</strong> Some locations offer off-peak discounts or simply have shorter waits so you get more time with your stylist.</li>
        </ul>

        <h2>Do Supercuts Prices Change by Location?</h2>
        <p>
          Yes. Supercuts is a franchise, meaning each location is independently owned and may set its own prices within
          a given range. Locations in higher cost-of-living areas (New York City, San Francisco, Boston) tend to charge
          $3–$6 more than those in smaller cities or suburban areas. Rural locations often sit at the lower end of the price range.
        </p>
        <p>
          The best way to know the exact price is to call your local Supercuts or check the Supercuts website for your
          specific location's service menu.
        </p>

        <h2>Is Supercuts Worth the Price?</h2>
        <p>
          For most people seeking a reliable, consistent haircut without the premium price tag of a full-service salon,
          Supercuts offers solid value. Stylists are licensed professionals, locations are widespread and convenient,
          and the online check-in feature keeps wait times manageable. If you need a quick, professional cut at a
          predictable price, Supercuts delivers.
        </p>

        <h2>Frequently Asked Questions About Supercuts Prices</h2>

        <h3>How much does a Supercuts haircut cost in 2025?</h3>
        <p>
          A standard adult haircut at Supercuts costs approximately $18–$28 depending on the location.
          Kids haircuts typically start at $14–$18.
        </p>

        <h3>Does Supercuts charge extra for shampooing?</h3>
        <p>
          Yes. A shampoo add-on at Supercuts usually costs an extra $5–$10 on top of the base haircut price.
        </p>

        <h3>Do Supercuts prices vary by location?</h3>
        <p>
          Yes, Supercuts prices vary slightly by region. Urban locations and high cost-of-living areas tend to charge
          a few dollars more. Always confirm with your local salon.
        </p>

        <h3>Does Supercuts accept tips?</h3>
        <p>
          Yes, tipping is accepted and appreciated at Supercuts. A standard tip is 15–20% of your haircut cost.
          Most locations accept cash tips, and some have added card tipping options at checkout.
        </p>
      </main>
    </>
  );
}
