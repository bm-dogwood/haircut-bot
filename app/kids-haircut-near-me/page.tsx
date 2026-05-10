import type { Metadata } from "next";
import { getPageSEO } from "@/lib/seo";
import SEOSchema from "@/components/SEOSchema";

const seo = getPageSEO("/kids-haircut-near-me");

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: seo.keywords.join(", "),
  alternates: { canonical: seo.canonical },
  openGraph: { title: seo.title, description: seo.description, url: seo.canonical, type: "website" },
};

export default function KidsHaircutNearMePage() {
  return (
    <>
      <SEOSchema config={seo} />
      <main style={{ fontFamily: "'Barlow', sans-serif", maxWidth: 900, margin: "0 auto", padding: "2rem 1rem" }}>
        <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "2.5rem", fontWeight: 900 }}>
          Kids' Haircuts Near Me – Affordable, Child-Friendly Salons
        </h1>

        <p style={{ fontSize: "1.15rem", lineHeight: 1.7, marginTop: "1rem" }}>
          Finding the right kids' haircut salon means balancing price, patience, and a child-friendly atmosphere.
          Whether you're booking your toddler's first trim or getting a school-year cut for your 10-year-old,
          this guide helps you find the best kids' haircut options near you.
        </p>

        <h2>Best Kids' Haircut Chains Near You</h2>

        {[
          {
            name: "Cookie Cutters Haircuts for Kids",
            price: "$20–$30",
            ageRange: "6 months – 12 years",
            notes: "Specialty kids' chain with themed chairs (cars, animals, rockets), tablets with cartoons, and a welcoming environment designed for children. First haircut certificates available.",
          },
          {
            name: "Pigtails & Crewcuts",
            price: "$18–$28",
            ageRange: "All ages",
            notes: "Franchise focused on children and families. Bright, playful stores with kid-sized salon chairs and gentle, patient stylists trained to work with young children.",
          },
          {
            name: "Great Clips",
            price: "$12–$16",
            ageRange: "All ages",
            notes: "Most affordable major chain option. Not kids-specific but widely available with consistent pricing. Good for older kids who are comfortable in a standard salon environment.",
          },
          {
            name: "Supercuts",
            price: "$14–$18",
            ageRange: "All ages",
            notes: "Walk-in friendly and widely available. Kids' pricing is usually a few dollars less than the adult rate. Online check-in lets you minimize waiting with antsy kids.",
          },
          {
            name: "Sport Clips",
            price: "$18–$22",
            ageRange: "Boys/teens",
            notes: "A great option for sports-loving boys and teenage guys. Sports TV and a fun environment make it a hit with older kids.",
          },
        ].map((salon) => (
          <div key={salon.name} style={{ marginBottom: "1.25rem", padding: "1rem 1.25rem", border: "1px solid #e0e0e0", borderRadius: "6px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.5rem" }}>
              <h3 style={{ margin: 0 }}>{salon.name}</h3>
              <span style={{ fontWeight: 700 }}>{salon.price}</span>
            </div>
            <p style={{ margin: "0 0 0.25rem", fontSize: "0.85rem", color: "#666" }}>Ages: {salon.ageRange}</p>
            <p style={{ margin: 0, color: "#444" }}>{salon.notes}</p>
          </div>
        ))}

        <h2>Kids' Haircut Prices Near You</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Location Type</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Price Range</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Best For</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Kids' specialty salon", "$20–$30", "Toddlers, anxious kids, first haircuts"],
              ["Budget walk-in chain", "$12–$18", "School-age kids on a budget"],
              ["Mid-tier chain", "$14–$22", "Reliable cuts, walk-in convenience"],
              ["Full-service family salon", "$20–$35", "Haircuts + styling, comfortable environment"],
              ["Independent barbershop", "$15–$25", "Boys who want fades/tapers"],
            ].map(([type, price, bestFor]) => (
              <tr key={type} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{type}</td>
                <td style={{ padding: "0.75rem" }}>{price}</td>
                <td style={{ padding: "0.75rem", fontSize: "0.9rem" }}>{bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Tips for a Stress-Free Kids' Haircut</h2>
        <ul>
          <li><strong>Schedule during non-peak hours:</strong> Weekday mornings mean shorter waits and calmer salon environments — ideal for easily distracted kids.</li>
          <li><strong>Bring a distraction:</strong> A tablet with their favorite show or a small toy can make 15 minutes feel much shorter.</li>
          <li><strong>Talk it up beforehand:</strong> Explain what will happen so the experience isn't surprising. Kids do better when they know what to expect.</li>
          <li><strong>Bring a photo:</strong> Show the stylist and your child the target style to avoid miscommunication.</li>
          <li><strong>Ask for a patient stylist:</strong> When you call ahead or check in, mention you're bringing a young child — many salons will assign their most kid-friendly stylist.</li>
          <li><strong>Reward afterward:</strong> A small treat after a successful haircut creates a positive association for next time.</li>
        </ul>

        <h2>First Haircut Tips for Toddlers</h2>
        <p>
          The first haircut is a milestone — and it can go smoothly with the right preparation:
        </p>
        <ol>
          <li>Choose a kids' specialty salon if possible — the environment is designed for this exact scenario.</li>
          <li>Have a parent sit in the chair and hold the child on their lap if needed.</li>
          <li>Ask for a "first haircut certificate" — many kids' salons offer them, along with a lock of hair to keep.</li>
          <li>Keep the cut simple — a basic trim is a win for a first visit. Save the style for when they're comfortable.</li>
          <li>Go at a time when your child is well-rested and not hungry — never attempt a first haircut when they're tired or cranky.</li>
        </ol>

        <h2>Kids' Haircut Frequency by Age</h2>
        <table style={{ width: "100%", borderCollapse: "collapse", margin: "1rem 0" }}>
          <thead>
            <tr style={{ background: "#f5f5f5" }}>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Age Group</th>
              <th style={{ padding: "0.75rem", textAlign: "left", borderBottom: "2px solid #ddd" }}>Recommended Frequency</th>
            </tr>
          </thead>
          <tbody>
            {[
              ["Toddlers (1–3)", "Every 3–4 months or as needed"],
              ["Preschool (3–5)", "Every 6–8 weeks"],
              ["School age (6–12)", "Every 4–8 weeks depending on style"],
              ["Teens", "Every 3–6 weeks for short styles; longer for longer hair"],
            ].map(([age, freq]) => (
              <tr key={age} style={{ borderBottom: "1px solid #eee" }}>
                <td style={{ padding: "0.75rem", fontWeight: 600 }}>{age}</td>
                <td style={{ padding: "0.75rem" }}>{freq}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h2>Frequently Asked Questions About Kids' Haircuts Near Me</h2>

        <h3>How much does a kids' haircut cost?</h3>
        <p>
          Kids haircuts at walk-in chains cost $12–$18. Specialty kids' salons like Cookie Cutters may charge
          $20–$30. Many salons offer free or discounted first haircuts for toddlers.
        </p>

        <h3>At what age can a child get their first haircut at a salon?</h3>
        <p>
          Most salons welcome children from age 1+ for their first haircut. Specialty kids' salons are
          designed to make the experience fun and comfortable for toddlers, with themed chairs and
          patient, child-trained stylists.
        </p>

        <h3>Which haircut chain is best for kids?</h3>
        <p>
          Cookie Cutters Haircuts for Kids and Pigtails & Crewcuts specialize in children with purpose-built
          environments. Great Clips and Supercuts also offer affordable kids' cuts at most locations with
          shorter wait times when you check in online.
        </p>

        <h3>Do kids' salons accept walk-ins?</h3>
        <p>
          Yes, most kids' haircut chains and standard walk-in salons accept walk-in customers. Specialty
          kids' salons like Cookie Cutters may sometimes prefer appointments during busy periods — check
          their website or call ahead to confirm.
        </p>
      </main>
    </>
  );
}
