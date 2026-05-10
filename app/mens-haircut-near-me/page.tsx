import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/mens-haircut-near-me");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function MensHaircutNearMePage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Men's Haircut Near Me – Best Barbers & Salons for Men
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Finding the right men's haircut near you comes down to knowing what style you want, how much you want
          to spend, and whether you need an appointment. This guide covers everything from budget walk-in chains
          to premium barbershops, so you can find the best men's haircut in your area.
        </p>

        <h2>Types of Men's Haircut Spots Near You</h2>

        {[
          {
            type: "Traditional Barbershop",
            priceRange: "$20–$45",
            best: "Fades, tapers, straight-razor shaves, classic cuts",
            notes: "Barbers specialize in men's hair. Often walk-in friendly, community-oriented, fast service.",
          },
          {
            type: "Men's Specialty Chain (Sport Clips, Floyd's)",
            priceRange: "$22–$40",
            best: "Men's cuts in a themed environment, consistency across locations",
            notes: "Sport Clips focuses on men with a sports TV theme. Floyd's 99 has a retro barbershop vibe.",
          },
          {
            type: "Budget Walk-In Chain (Supercuts, Great Clips)",
            priceRange: "$14–$28",
            best: "Quick, reliable cuts at low cost",
            notes: "Most affordable option for standard cuts. Good for maintenance trims.",
          },
          {
            type: "Upscale Barbershop / Grooming Lounge",
            priceRange: "$40–$80+",
            best: "Premium experience, beard grooming, scalp treatments",
            notes: "Full grooming experience with hot towels, beard shaping, and personalized service.",
          },
        ].map((item) => (
          <div key={item.type} style={{ marginBottom: "1.25rem", padding: "1rem 1.25rem", border: "1px solid #e0e0e0", borderRadius: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <h3 style={{ margin: 0 }}>{item.type}</h3>
              <span style={{ fontWeight: 700, color: "#333" }}>{item.priceRange}</span>
            </div>
            <p style={{ margin: "0 0 0.4rem", fontWeight: 600, fontSize: "0.9rem" }}>Best for: {item.best}</p>
            <p style={{ margin: 0, color: "#555", fontSize: "0.9rem" }}>{item.notes}</p>
          </div>
        ))}

        <h2>Popular Men's Haircut Styles & What to Ask For</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Style</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>What to Tell Your Barber</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Maintenance</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Fade", "Low, mid, or high fade with desired guard number on sides", "Every 2–4 weeks"],
              ["Taper", "Tapered sides, specific length on top", "Every 3–5 weeks"],
              ["Crew Cut", "Short on sides and back, slightly longer on top", "Every 3–5 weeks"],
              ["Buzz Cut", "Guard number (e.g. #2 or #3 all over)", "Every 2–4 weeks"],
              ["Undercut", "Shaved or very short sides, longer on top", "Every 4–6 weeks"],
              ["Textured / Messy", "Scissor cut with texture, no hard part", "Every 5–8 weeks"],
              ["Classic Side Part", "Medium length, hard side part, tapered back", "Every 4–6 weeks"],
            ].map(([style, ask, maintenance]) => (
              <tr key={style} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{style}</td>
                <td style={{ padding: "0.75rem", fontSize: "0.9rem" }}>{ask}</td>
                <td style={{ padding: "0.75rem", fontSize: "0.9rem" }}>{maintenance}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>How Much Does a Men's Haircut Cost Near Me?</h2>
        <p>
          The national average for a men's haircut is around $28, but prices vary significantly by location type:
        </p>
        <ul>
          <li><strong>Budget chains:</strong> $14–$20 (Great Clips, Cost Cutters)</li>
          <li><strong>Mid-tier chains:</strong> $18–$28 (Supercuts, Sport Clips)</li>
          <li><strong>Traditional barbershops:</strong> $20–$45</li>
          <li><strong>Upscale grooming lounges:</strong> $45–$80+</li>
        </ul>
        <p>
          Don't forget to factor in a tip — 15–20% is standard at both barbershops and salons.
        </p>

        <h2>Barbershop vs. Salon for Men's Haircuts</h2>
        <p>
          Barbershops are licensed specifically for men's grooming, including straight-razor work on the neck
          and face. They tend to specialize in short cuts, fades, and beard shaping. Hair salons are licensed
          for a broader range of services and work with all hair types and lengths, but may have less experience
          with tight fades or traditional barber techniques.
        </p>
        <p>
          For a clean fade, taper, or traditional cut, a barber is often the better choice. For longer styles,
          textured cuts, or color work, a salon stylist may have an edge.
        </p>

        <h2>Tips for Getting the Best Men's Haircut Near You</h2>
        <ul>
          <li>Use reference photos — show your barber exactly what you want on your phone.</li>
          <li>Know your guard numbers for clipper work (1 = very short, 8 = longer).</li>
          <li>Communicate about your part preference and whether you want a hard line or soft fade.</li>
          <li>Visit the same barber regularly — they learn your hair's growth pattern and natural tendencies.</li>
          <li>Ask about beard trimming upfront if you want shaping done in the same visit.</li>
        </ul>

        <h2>Frequently Asked Questions About Men's Haircuts Near Me</h2>

        <h3>How much does a men's haircut cost?</h3>
        <p>
          Men's haircuts range from $15 at budget chains to $50+ at upscale barbershops.
          The national average for a men's haircut is around $28.
        </p>

        <h3>What's the difference between a barbershop and a salon for men's haircuts?</h3>
        <p>
          Barbershops specialize in men's cuts, fades, beard trims, and straight-razor shaves. Salons offer
          a wider range of services for all hair types. Barbershops often provide a more tailored experience
          for men's short and medium styles.
        </p>

        <h3>Which chains specialize in men's haircuts?</h3>
        <p>
          Sport Clips, Roosters Men's Grooming, and Floyd's 99 Barbershop specialize in men's haircuts.
          Supercuts and Great Clips also serve men at more affordable prices.
        </p>

        <h3>How often should men get a haircut?</h3>
        <p>
          For short styles like fades and buzz cuts, every 2–4 weeks keeps the look sharp. Medium-length
          styles last 4–6 weeks. Longer styles may only need a trim every 6–8 weeks.
        </p>
      </main>
    </>
  );
}
