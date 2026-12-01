import type { Metadata } from "next";
import Link from "next/link";

const title = "Comparing New Homes in Brampton and South Caledon";
const description = "A buyer’s checklist for comparing new-home communities along Mayfield Road, including Orchard Park by Caivan.";
const canonical = "https://parveenarora.ca/guides/compare-new-homes-brampton-south-caledon";

export const metadata: Metadata = {
  title: `${title} | Parveen Arora`,
  description,
  alternates: { canonical },
  openGraph: { type: "article", title, description, url: canonical },
  twitter: { card: "summary", title, description },
};

export default function NewHomesGuide() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16 text-slate-900">
      <Link className="underline" href="/">Back to Parveen Arora</Link>
      <article className="mt-10 space-y-6">
        <p className="text-sm">Team Arora · <time dateTime="2026-12-01">December 1, 2026</time></p>
        <h1 className="font-serif text-4xl md:text-5xl">{title}</h1>
        <p>Mayfield Road is a useful starting point when your shortlist spans Brampton and South Caledon. Caivan has announced Orchard Park, a community of townhomes and detached homes near Mayfield and Chinguacousy. Before comparing it with a Brampton development, separate the location, the home and the purchase timeline.</p>
        <h2 className="font-serif text-2xl">Put your routes on the map first</h2>
        <p>Use an actual weekday destination and time when comparing the drive or transit trip. If the community is still planned, use the nearest confirmed intersection as a reference, then ask where the entrance and your lot will be. Check whether the roads and services you need are already available.</p>
        <h2 className="font-serif text-2xl">Ask the same questions about every quoted home</h2>
        <p>Use one row per lot and model. Record the layout, parking, included features and quoted price before adding lot premiums or options. If a second quote includes finished lower-level space, compare the above-grade and lower-level areas separately so you can see where the difference sits.</p>
        <h2 className="font-serif text-2xl">Track document dates and closing timing</h2>
        <p>Ask for the current deposit schedule and expected closing for the specific home. If one community is coming soon, use that time to identify the layouts and terms you would need to see. <a className="underline" href="https://caivan.com/greater-toronto-area/caledon/orchard-park/">Caivan’s Orchard Park announcement</a> describes the community. The <a className="underline" href="https://orchardparkbycaivan.com/">Team Arora Orchard Park website</a> has the South Caledon project overview and a place to request release updates.</p>
      </article>
    </main>
  );
}
