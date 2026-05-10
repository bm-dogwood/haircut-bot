import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/walk-in-haircuts");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function WalkInHaircutsPage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Walk-In Haircuts Near Me – No Appointment Needed
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Sometimes you need a haircut today — not next Tuesday at 3pm. Walk-in haircut salons make it easy to get
          a professional cut whenever it fits your schedule, with no booking required. Here's everything you need
          to know about finding walk-in haircuts near you and making the most of them.
        </p>

        <h2>Best Walk-In Haircut Chains</h2>
        <p>
          These national chains are built around the walk-in model. All locations accept walk-in customers
          without an appointment:
        </p>

        {[
          {
            name: "Great Clips",
            details: "4,400+ locations. Offers online check-in through its app to hold your place in line. One of the most affordable options at $14–$20 per adult cut.",
          },
          {
            name: "Supercuts",
            details: "2,400+ locations. Known for consistent quality. Online check-in available. Adult cuts run $18–$28. Shampoo add-ons available.",
          },
          {
            name: "Sport Clips",
            details: "1,800+ locations. Men's-focused with a sports theme. MVP Experience includes shampoo and scalp massage. $22–$32 per cut.",
          },
          {
            name: "Cost Cutters",
            details: "400+ locations, mainly in Midwest and South. Affordable pricing comparable to Great Clips. Family-friendly with kids' cuts.",
          },
          {
            name: "Fantastic Sams",
            details: "1,000+ locations. Full-service walk-in salon offering cuts, color, and treatments. Adult cuts start around $20.",
          },
          {
            name: "Hair Cuttery",
            details: "Strong East Coast presence. Walk-ins welcome. Full-service with cuts, color, and styling starting at $22.",
          },
        ].map((chain) => (
          <div key={chain.name} style={{ marginBottom: "1rem", padding: "1rem", background: "#f9f9f9", borderLeft: "4px solid #333", borderRadius: "0 4px 4px 0" }}>
            <h3 style={{ margin: "0 0 0.5rem" }}>{chain.name}</h3>
            <p style={{ margin: 0 }}>{chain.details}</p>
          </div>
        ))}

        <h2>How Walk-In Haircut Check-In Works</h2>
        <p>
          Most major chains now offer a hybrid system that combines the freedom of walk-ins with the efficiency
          of scheduled appointments. Here's how it typically works:
        </p>
        <ol>
          <li><strong>Open the app or website</strong> — Find your nearest location and see current wait times.</li>
          <li><strong>Check in online</strong> — Add yourself to the virtual queue from home or on your way over.</li>
          <li><strong>Arrive when it's your turn</strong> — You'll get a notification when a stylist is almost ready for you.</li>
          <li><strong>Walk in for your cut</strong> — No waiting around in the salon unnecessarily.</li>
        </ol>
        <p>
          If you don't check in online, you can still walk in directly. You'll simply be added to the in-person queue.
        </p>

        <h2>Best Times to Walk In for a Haircut</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Time</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Wait Time</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Notes</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Weekday 9–11am", "0–10 min", "Best time — salons just opened, few customers"],
              ["Weekday 1–3pm", "5–15 min", "Post-lunch lull, manageable wait"],
              ["Weekday evenings 5–7pm", "20–40 min", "After-work rush, busier"],
              ["Saturday morning 9–11am", "10–25 min", "Popular but manageable"],
              ["Saturday 11am–2pm", "30–60 min", "Peak weekend rush — expect a wait"],
              ["Sunday afternoon", "10–20 min", "Typically quieter than Saturday"],
            ].map(([time, wait, note]) => (
              <tr key={time} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{time}</td>
                <td style={{ padding: "0.75rem" }}>{wait}</td>
                <td style={{ padding: "0.75rem", fontSize: "0.9rem", color: "#555" }}>{note}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Walk-In Haircuts for Specific Needs</h2>

        <h3>Walk-In Men's Haircuts</h3>
        <p>
          Men's walk-in cuts are the bread and butter of chains like Sport Clips, Supercuts, and Great Clips.
          Expect efficient service for fades, tapers, scissor cuts, and buzz cuts. Most men's cuts take 15–25 minutes.
        </p>

        <h3>Walk-In Women's Haircuts</h3>
        <p>
          Women's cuts at walk-in chains are typically limited to trims and basic layers. For complex styling,
          blowouts, or significant cuts, chains can handle it — just expect a longer visit and potentially a
          few extra dollars for longer hair.
        </p>

        <h3>Walk-In Kids' Haircuts</h3>
        <p>
          All major chains accept kids' walk-in haircuts, usually at a discounted price. Specialty kids' salons
          like Cookie Cutters also operate on a walk-in model with kid-friendly chairs and entertainment to keep
          little ones calm.
        </p>

        <h2>Frequently Asked Questions About Walk-In Haircuts</h2>

        <h3>Which haircut chains accept walk-ins?</h3>
        <p>
          Great Clips, Supercuts, Sport Clips, Cost Cutters, and Fantastic Sams all offer walk-in haircuts
          with no appointment required at most locations.
        </p>

        <h3>What is the best time to walk in for a haircut?</h3>
        <p>
          Weekday mornings (9am–11am) and early afternoons (1pm–3pm) tend to have the shortest wait times.
          Avoid Saturdays between 11am–2pm when salons are at peak busyness.
        </p>

        <h3>Can I check in online for walk-in haircuts?</h3>
        <p>
          Yes! Many walk-in chains like Great Clips and Supercuts allow you to check in online via their app
          to hold your place in line before arriving.
        </p>

        <h3>How long does a walk-in haircut take?</h3>
        <p>
          The cut itself typically takes 15–25 minutes. Total time including waiting depends on the queue —
          anywhere from 5 minutes to an hour during busy periods. Online check-in significantly reduces actual wait time.
        </p>
      </main>
    </>
  );
}
