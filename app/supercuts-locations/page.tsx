import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/supercuts-locations");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function SupercutsLocationsPage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Supercuts Locations Near Me – Find Your Nearest Salon
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          With over 2,400 locations across the United States, there's almost certainly a Supercuts near you. Whether
          you're at home, at work, or traveling, this guide helps you find the nearest Supercuts, check hours, and
          understand what to expect when you walk through the door.
        </p>

        <h2>How Many Supercuts Locations Are There?</h2>
        <p>
          Supercuts operates more than 2,400 salons nationwide, making it one of the largest hair salon chains in
          America. It's part of Regis Corporation, which also owns Cost Cutters, SmartStyle, and other salon brands.
          Supercuts locations are found in strip malls, shopping centers, and standalone storefronts in all 50 states.
        </p>

        <h2>How to Find a Supercuts Near You</h2>
        <ol>
          <li><strong>Visit supercuts.com/salons</strong> — The official salon locator lets you search by city, state, or zip code.</li>
          <li><strong>Use the Supercuts app</strong> — Download the app to find nearby locations, check wait times, and check in online.</li>
          <li><strong>Search Google Maps</strong> — Search "Supercuts near me" to see a map view with hours and directions.</li>
          <li><strong>Use Haircut.Bot</strong> — Our directory aggregates Supercuts and other salon locations for easy comparison.</li>
        </ol>

        <h2>Supercuts Hours of Operation</h2>
        <p>
          Most Supercuts locations follow a similar schedule, though hours can vary slightly by location and season:
        </p>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Day</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Typical Hours</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Monday", "9:00 AM – 9:00 PM"],
              ["Tuesday", "9:00 AM – 9:00 PM"],
              ["Wednesday", "9:00 AM – 9:00 PM"],
              ["Thursday", "9:00 AM – 9:00 PM"],
              ["Friday", "9:00 AM – 9:00 PM"],
              ["Saturday", "9:00 AM – 7:00 PM"],
              ["Sunday", "10:00 AM – 6:00 PM"],
            ].map(([day, hours]) => (
              <tr key={day} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{day}</td>
                <td style={{ padding: "0.75rem" }}>{hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ fontSize: "0.9rem", color: "#666" }}>
          * Hours are typical averages. Confirm with your local location, especially on holidays.
        </p>

        <h2>States With the Most Supercuts Locations</h2>
        <p>
          Supercuts has a strong presence in densely populated states. California, Texas, Florida, New York, and
          Illinois tend to have the highest concentration of locations. If you're in a major metro area, you'll
          likely find multiple Supercuts within a few miles of each other.
        </p>

        <h2>What to Expect at a Supercuts Location</h2>
        <ul>
          <li><strong>Walk-ins welcome:</strong> All Supercuts locations accept walk-in customers — no appointment needed.</li>
          <li><strong>Online check-in:</strong> Save your place in line by checking in via the app before you arrive.</li>
          <li><strong>Licensed stylists:</strong> Every stylist is a licensed cosmetologist or barber.</li>
          <li><strong>Consistent pricing:</strong> Menu prices are posted in-salon and on the website.</li>
          <li><strong>Clean, professional environment:</strong> Supercuts maintains brand standards across all franchise locations.</li>
        </ul>

        <h2>Supercuts vs. Other Walk-In Salons Near You</h2>
        <p>
          Not every neighborhood has a Supercuts, and sometimes a comparable chain may be closer. Here are similar
          walk-in alternatives if there's no Supercuts nearby:
        </p>
        <ul>
          <li><strong>Great Clips</strong> – 4,000+ locations, slightly lower prices on average.</li>
          <li><strong>Cost Cutters</strong> – Also part of Regis Corp, similar pricing to Supercuts.</li>
          <li><strong>Sport Clips</strong> – Men's-focused, sports-themed experience.</li>
          <li><strong>Fantastic Sams</strong> – Full-service salon with walk-in options.</li>
          <li><strong>Hair Cuttery</strong> – Strong presence on the East Coast.</li>
        </ul>

        <h2>Supercuts on Holidays</h2>
        <p>
          Supercuts locations are typically open on most holidays, including Memorial Day, Labor Day, and Columbus Day,
          though with reduced hours. They may be closed or have very limited hours on Thanksgiving Day and Christmas Day.
          Always check the specific location's holiday schedule through the app or website.
        </p>

        <h2>Frequently Asked Questions About Supercuts Locations</h2>

        <h3>How many Supercuts locations are there?</h3>
        <p>
          Supercuts has over 2,400 locations across the United States, making it one of the largest hair salon chains in the country.
        </p>

        <h3>What are typical Supercuts hours?</h3>
        <p>
          Most Supercuts locations are open Monday–Friday 9am–9pm, Saturday 9am–7pm, and Sunday 10am–6pm.
          Hours may vary by location.
        </p>

        <h3>Does Supercuts accept walk-ins?</h3>
        <p>
          Yes! All Supercuts locations accept walk-in customers. You can also check in online to save your spot
          before you arrive.
        </p>

        <h3>Is there a Supercuts in my area?</h3>
        <p>
          With 2,400+ locations nationwide, Supercuts is available in most cities and suburbs across the US.
          Use the Supercuts salon locator or Haircut.Bot to find the nearest location to your zip code.
        </p>
      </main>
    </>
  );
}
