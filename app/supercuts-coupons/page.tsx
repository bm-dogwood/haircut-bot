import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/supercuts-coupons");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function SupercutsCouponsPage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Supercuts Coupons & Deals 2025 – Save on Your Next Haircut
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Supercuts regularly runs promotions and discounts that can save you $2–$10 on your next haircut.
          This guide explains every way to find valid Supercuts coupons in 2025, from their official app to
          third-party deal sites.
        </p>

        <h2>Where to Find Supercuts Coupons in 2025</h2>

        {[
          {
            source: "Supercuts App",
            discount: "Up to $5 off",
            details: "The Supercuts mobile app (iOS and Android) is the most reliable source for exclusive digital coupons. Download it, create a free account, and check the Offers tab regularly.",
          },
          {
            source: "Email Newsletter",
            discount: "$2–$5 off",
            details: "Sign up for Supercuts emails on their website. Subscribers receive periodic discount codes, especially around holidays and seasonal promotions.",
          },
          {
            source: "RetailMeNot",
            discount: "Varies",
            details: "RetailMeNot aggregates user-submitted and verified Supercuts coupons. Check before every visit — codes are frequently added and removed.",
          },
          {
            source: "Coupons.com",
            discount: "Varies",
            details: "Another reliable aggregator for printable and digital Supercuts discount codes. Filter by your zip code for location-specific deals.",
          },
          {
            source: "Groupon",
            discount: "20–40% off",
            details: "Individual Supercuts franchise locations sometimes list deals on Groupon for new customers. These are often the deepest discounts available.",
          },
          {
            source: "Honey / Capital One Shopping",
            discount: "Varies",
            details: "Browser extensions like Honey automatically apply coupon codes at checkout when booking or purchasing Supercuts gift cards online.",
          },
        ].map((item) => (
          <div key={item.source} style={{ marginBottom: "1rem", padding: "1rem 1.25rem", border: "1px solid #e0e0e0", borderRadius: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
              <h3 style={{ margin: 0 }}>{item.source}</h3>
              <span style={{ background: "#111", color: "#fff", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.85rem", fontWeight: 700 }}>
                {item.discount}
              </span>
            </div>
            <p style={{ margin: 0, color: "#444" }}>{item.details}</p>
          </div>
        ))}

        <h2>Supercuts Loyalty Program – Supercard</h2>
        <p>
          Supercuts offers a loyalty rewards program called the Supercard. Here's how it works:
        </p>
        <ul>
          <li>Sign up for a Supercard at any location or through the Supercuts app.</li>
          <li>Every haircut you purchase earns points toward your next reward.</li>
          <li>After a set number of qualifying visits, receive a discount or free service.</li>
          <li>The program is free to join and tracks your history automatically via the app.</li>
        </ul>
        <p>
          The Supercard is particularly valuable for regular customers who visit monthly — the rewards add up to
          one or two free (or significantly discounted) haircuts per year.
        </p>

        <h2>Seasonal Supercuts Promotions to Watch For</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Time of Year</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Typical Offer</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Back to School (Aug–Sep)", "$2–$3 off kids' cuts"],
              ["Father's Day (June)", "Discounts on men's cuts"],
              ["Holidays (Nov–Dec)", "Gift card bonuses and app deals"],
              ["New Year (January)", "Fresh start promotions"],
              ["Spring (March–April)", "General discount codes via email"],
            ].map(([period, offer]) => (
              <tr key={period} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{period}</td>
                <td style={{ padding: "0.75rem" }}>{offer}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Supercuts Gift Cards as a Coupon Strategy</h2>
        <p>
          Supercuts sells gift cards at face value, but they're frequently available at a discount through
          third-party resellers like Raise.com, where users sell unwanted gift cards at 5–15% below face value.
          Buying a $25 Supercuts gift card for $21 effectively gives you a permanent discount on every visit.
        </p>

        <h2>How to Use a Supercuts Coupon</h2>
        <ol>
          <li>Find your coupon from one of the sources above (digital code or printable).</li>
          <li>Visit your nearest Supercuts location during normal business hours.</li>
          <li>Show the digital coupon on your phone or present the printed version to the stylist or receptionist.</li>
          <li>The discount will be applied at checkout before payment.</li>
        </ol>
        <p>
          Note: Most Supercuts coupons cannot be combined with other offers. Always check the fine print for
          expiration dates and location restrictions, as franchise owners may opt out of certain promotions.
        </p>

        <h2>Frequently Asked Questions About Supercuts Coupons</h2>

        <h3>Does Supercuts offer coupons?</h3>
        <p>
          Yes! Supercuts regularly offers coupons through its website, mobile app, email newsletter, and
          partner sites. Common deals include $2–$5 off haircuts.
        </p>

        <h3>How do I get a Supercuts coupon?</h3>
        <p>
          Download the Supercuts app, sign up for their email list, or check RetailMeNot and Coupons.com
          for the latest discount codes. The app is the most consistent source of active deals.
        </p>

        <h3>Does Supercuts have a loyalty program?</h3>
        <p>
          Yes. The Supercard loyalty program rewards frequent customers with discounts after a qualifying
          number of visits. Sign up is free via the app or in-store.
        </p>

        <h3>Can I use a Supercuts coupon on kids' haircuts?</h3>
        <p>
          It depends on the specific coupon. Some promotions apply to all services, while others are
          limited to adult cuts. Always check the coupon terms or ask the salon before your visit.
        </p>
      </main>
    </>
  );
}
