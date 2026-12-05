import type { Metadata } from "next";
import Link from "next/link";
import { getClubsCatalog } from "@/lib/clubs";

const SITE_URL = "https://relateworld.org";

export const metadata: Metadata = {
  title: "Site Map",
  description:
    "Relate World is a charity that helps people become self-reliant and sustainable through H.E.L.P, education, Care & Connect Day and free clubs for every age.",
  alternates: { canonical: "/sitemap" },
};

type SitemapLink = { label: string; href: string };
type SitemapGroup = { title: string; links: SitemapLink[] };

export default async function SitemapPage() {
  const { clubs } = await getClubsCatalog();
  const clubLinks: SitemapLink[] = clubs.map((club) => ({
    label: club.name,
    href: `/${club.slug}`,
  }));

  const whatWeDo = [
    {
      label: "H.E.L.P",
      text: "We step in where people are struggling, serve the whole person, and help them grow beyond today — Helping Every Life Prosper.",
      href: "/help",
      cta: "Explore H.E.L.P",
    },
    {
      label: "Education",
      text: "School kits, peer learning, exam prep and Launchpad guidance that give learners the tools to stand on their own.",
      href: "/education",
      cta: "Explore education",
    },
    {
      label: "Care & Connect Day",
      text: "Every first weekend of December, clubs turn a year of saving and teamwork into direct, real-need community care.",
      href: "/care-connect-day",
      cta: "See Care & Connect",
    },
    {
      label: "Clubs",
      text: "Free clubs for every age are the community where this help, learning and care actually happen, week by week.",
      href: "/join",
      cta: "Join a club",
    },
  ];

  const groups: SitemapGroup[] = [
    {
      title: "Our Mission",
      links: [
        { label: "H.E.L.P — Helping Every Life Prosper", href: "/help" },
        { label: "Care & Connect Day", href: "/care-connect-day" },
        { label: "Education", href: "/education" },
        { label: "About Relate", href: "/about" },
        { label: "Our Team", href: "/team" },
      ],
    },
    {
      title: "How We Help",
      links: [
        { label: "Give or get help", href: "/requests" },
        { label: "The H.E.L.P pillars", href: "/help#pillars" },
        { label: "Care standards", href: "/care-connect-day#standard" },
        { label: "Prayer requests", href: "/prayer-requests" },
        { label: "Our services", href: "/services" },
        { label: "Volunteer offices", href: "/offices" },
        { label: "Support a club", href: "/contact" },
      ],
    },
    {
      title: "Education",
      links: [
        { label: "Education overview", href: "/education" },
        { label: "School Kit, peer learning & exam prep", href: "/education#pillars" },
        { label: "Education seasons", href: "/education#season" },
        { label: "Resources", href: "/resources" },
        { label: "Enroll", href: "/enroll" },
        { label: "Fees", href: "/fees" },
        { label: "Membership", href: "/membership" },
      ],
    },
    {
      title: "Clubs",
      links: [
        { label: "Join a club", href: "/join" },
        ...clubLinks,
        { label: "Season guides", href: "/magazines/anchor" },
        { label: "Club events", href: "/events/clubs" },
        { label: "Sports", href: "/sports" },
      ],
    },
    {
      title: "Community & Faith",
      links: [
        { label: "Events", href: "/events" },
        { label: "Calendar", href: "/calendar" },
        { label: "News", href: "/news" },
        { label: "Announcements", href: "/announcements" },
        { label: "Gallery", href: "/gallery" },
        { label: "Lost & found", href: "/lost-found" },
        { label: "Prayer times", href: "/prayer" },
        { label: "The Relate manual", href: "/manual" },
      ],
    },
    {
      title: "Store & Support",
      links: [
        { label: "Store", href: "/store" },
        { label: "FAQ", href: "/faq" },
        { label: "Contact", href: "/contact" },
        { label: "Sign in", href: "/signin" },
        { label: "Privacy policy", href: "/privacy" },
        { label: "Terms of service", href: "/terms" },
        { label: "Cookie policy", href: "/cookies" },
      ],
    },
  ];

  const navigationItems = groups.flatMap((group) =>
    group.links
      .filter((link) => !link.href.includes("#"))
      .map((link) => link),
  );
  const seen = new Set<string>();
  const itemListElement = navigationItems
    .filter((item) => {
      if (seen.has(item.href)) return false;
      seen.add(item.href);
      return true;
    })
    .map((item, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: item.label,
      url: `${SITE_URL}${item.href}`,
    }));

  return (
    <section className="flex-1 px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-cyan">
            Relate World
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-navy md:text-5xl">
            Site Map
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
            Relate World is a charity that helps people become self-reliant and
            sustainable. We are engaged partners, not a distant charity: we ask
            how we can help you reach your goal, then build the skills,
            opportunities and networks that make help today unnecessary
            tomorrow.
          </p>
        </div>

        <div className="mb-14">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.14em] text-gray-500">
            What we do
          </h2>
          <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {whatWeDo.map((item) => (
              <div key={item.label} className="border-t border-gray-200 pt-4">
                <h3 className="font-display text-lg font-bold text-navy">
                  {item.label}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {item.text}
                </p>
                <Link
                  href={item.href}
                  className="mt-3 inline-flex min-h-9 items-center text-sm font-medium text-cyan transition-colors hover:text-navy"
                >
                  {item.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-gray-500">
            Browse the site
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="mb-4 border-b border-gray-200 pb-3 text-sm font-semibold uppercase tracking-[0.14em] text-gray-500">
                {group.title}
              </h2>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={`${group.title}-${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-9 items-center text-sm text-navy transition-colors hover:text-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Relate World site navigation",
            itemListElement,
          }),
        }}
      />
    </section>
  );
}
