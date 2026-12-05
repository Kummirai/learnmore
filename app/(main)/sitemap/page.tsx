import type { Metadata } from "next";
import Link from "next/link";
import { getClubsCatalog } from "@/lib/clubs";

const SITE_URL = "https://relateworld.org";

export const metadata: Metadata = {
  title: "Site Map",
  description:
    "Relate World helps every life prosper (HELP)—measuring every program, interaction & resource against one outcome: sustainability, self-reliance, and independence.",
  alternates: { canonical: "/sitemap" },
};

type SitemapLink = { label: string; href: string };
type SitemapGroup = { title: string; links: SitemapLink[] };
type SitemapSection = { title?: string; groups: SitemapGroup[] };

export default async function SitemapPage() {
  const { clubs } = await getClubsCatalog();
  const clubLinks: SitemapLink[] = clubs.map((club) => ({
    label: club.name,
    href: `/${club.slug}`,
  }));

  const sections: SitemapSection[] = [
    {
      groups: [
        {
          title: "Our work",
          links: [
            { label: "H.E.L.P", href: "/help" },
            { label: "Education", href: "/education" },
            { label: "Care & Connect Day", href: "/care-connect-day" },
            { label: "Clubs", href: "/join" },
          ],
        },
        {
          title: "Get help",
          links: [
            { label: "Give or get help", href: "/requests" },
            { label: "Prayer requests", href: "/prayer-requests" },
            { label: "Our services", href: "/services" },
            { label: "Contact", href: "/contact" },
          ],
        },
        {
          title: "Give help",
          links: [
            { label: "Support a club", href: "/contact" },
            { label: "Volunteer offices", href: "/offices" },
            { label: "Store", href: "/store" },
            { label: "Membership", href: "/membership" },
          ],
        },
        {
          title: "About Relate",
          links: [
            { label: "About Relate", href: "/about" },
            { label: "Our Team", href: "/team" },
            { label: "The Relate manual", href: "/manual" },
            { label: "FAQ", href: "/faq" },
          ],
        },
      ],
    },
    {
      title: "H.E.L.P",
      groups: [
        {
          title: "Explore",
          links: [
            { label: "H.E.L.P — Helping Every Life Prosper", href: "/help" },
            { label: "The H.E.L.P pillars", href: "/help#pillars" },
            { label: "Care standards", href: "/care-connect-day#standard" },
          ],
        },
        {
          title: "Get help",
          links: [
            { label: "Give or get help", href: "/requests" },
            { label: "Prayer requests", href: "/prayer-requests" },
            { label: "Our services", href: "/services" },
          ],
        },
        {
          title: "Give help",
          links: [
            { label: "Support a club", href: "/contact" },
            { label: "Volunteer offices", href: "/offices" },
            { label: "Store", href: "/store" },
          ],
        },
      ],
    },
    {
      title: "Education",
      groups: [
        {
          title: "Explore",
          links: [
            { label: "Education overview", href: "/education" },
            {
              label: "School Kit, peer learning & exam prep",
              href: "/education#pillars",
            },
            { label: "Education seasons", href: "/education#season" },
          ],
        },
        {
          title: "Take part",
          links: [
            { label: "Resources", href: "/resources" },
            { label: "Enroll", href: "/enroll" },
            { label: "Fees", href: "/fees" },
            { label: "Membership", href: "/membership" },
          ],
        },
      ],
    },
    {
      title: "Care & Connect Day",
      groups: [
        {
          title: "About",
          links: [
            { label: "Care & Connect Day", href: "/care-connect-day" },
            { label: "The care standard", href: "/care-connect-day#standard" },
            { label: "The season", href: "/care-connect-day#season" },
          ],
        },
        {
          title: "Get involved",
          links: [
            { label: "Support a club", href: "/contact" },
            { label: "Gallery", href: "/gallery" },
            { label: "Contact", href: "/contact" },
          ],
        },
      ],
    },
    {
      title: "Clubs",
      groups: [
        {
          title: "Join",
          links: [
            { label: "Join a club", href: "/join" },
            { label: "Sports", href: "/sports" },
            { label: "Enroll", href: "/enroll" },
          ],
        },
        { title: "Our clubs", links: clubLinks },
        {
          title: "Season & events",
          links: [
            { label: "Season guides", href: "/magazines/anchor" },
            { label: "Club events", href: "/events/clubs" },
            { label: "Calendar", href: "/calendar" },
          ],
        },
      ],
    },
    {
      title: "Community & Faith",
      groups: [
        {
          title: "Gather",
          links: [
            { label: "Events", href: "/events" },
            { label: "Calendar", href: "/calendar" },
            { label: "News", href: "/news" },
            { label: "Announcements", href: "/announcements" },
          ],
        },
        {
          title: "Faith",
          links: [
            { label: "Prayer times", href: "/prayer" },
            { label: "Prayer requests", href: "/prayer-requests" },
            { label: "The Relate manual", href: "/manual" },
          ],
        },
        {
          title: "Connect",
          links: [
            { label: "Gallery", href: "/gallery" },
            { label: "Lost & found", href: "/lost-found" },
            { label: "FAQ", href: "/faq" },
            { label: "Contact", href: "/contact" },
          ],
        },
      ],
    },
    {
      title: "Store & Support",
      groups: [
        {
          title: "Store",
          links: [
            { label: "Store", href: "/store" },
            { label: "Membership", href: "/membership" },
          ],
        },
        {
          title: "Account",
          links: [{ label: "Sign in", href: "/signin" }],
        },
        {
          title: "Policies",
          links: [
            { label: "Privacy policy", href: "/privacy" },
            { label: "Terms of service", href: "/terms" },
            { label: "Cookie policy", href: "/cookies" },
          ],
        },
      ],
    },
  ];

  const seen = new Set<string>();
  const itemListElement = sections
    .flatMap((section) => section.groups)
    .flatMap((group) => group.links)
    .filter((link) => !link.href.includes("#"))
    .filter((link) => {
      if (seen.has(link.href)) return false;
      seen.add(link.href);
      return true;
    })
    .map((link, index) => ({
      "@type": "SiteNavigationElement",
      position: index + 1,
      name: link.label,
      url: `${SITE_URL}${link.href}`,
    }));

  return (
    <section className="flex-1 px-5 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 max-w-3xl">
          <h1 className="font-display text-3xl font-bold tracking-tight text-navy md:text-4xl">
            Relate World Site Map
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-gray-600 md:text-base">
            Relate World helps every life prosper through H.E.L.P — Helping
            Every Life Prosper. Every club, programme and act of care is
            measured against one outcome: self-reliance and independence, so
            help today does not become a need for help tomorrow.
          </p>
        </div>

        {sections.map((section, index) => (
          <section
            key={section.title ?? "overview"}
            className={
              index === 0
                ? "mb-16"
                : "mb-14 border-t border-gray-200 pt-10 md:pt-12"
            }
          >
            {section.title && (
              <h2 className="mb-7 font-display text-2xl font-bold tracking-tight text-navy md:text-3xl">
                {section.title}
              </h2>
            )}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {section.groups.map((group) => (
                <nav key={group.title} aria-label={group.title}>
                  <h3 className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-gray-500">
                    {group.title}
                  </h3>
                  <ul className="space-y-2">
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.href}-${link.label}`}>
                        <Link
                          href={link.href}
                          className="inline-flex min-h-8 items-center text-sm text-navy transition-colors hover:text-cyan"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ))}
            </div>
          </section>
        ))}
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
