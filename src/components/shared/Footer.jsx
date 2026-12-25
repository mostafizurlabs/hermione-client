import Link from "next/link";
import { HeartHandshake, MapPin } from "lucide-react";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Upcoming Events", href: "/upcoming-events" },
      { label: "Login", href: "/login" },
      { label: "Register", href: "/register" },
    ],
  },
  {
    title: "Our Activities",
    links: [
      {
        label: "Winter Clothes Distribution",
        href: "/upcoming-events",
      },
      {
        label: "Food Distribution",
        href: "/upcoming-events",
      },
      {
        label: "Community Support",
        href: "/upcoming-events",
      },
      {
        label: "Social Awareness",
        href: "/upcoming-events",
      },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-[#131312]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-4">
          <Link href="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <HeartHandshake size={26} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                Hermione
              </h2>

              <p className="text-[10px] font-semibold tracking-widest text-emerald-600">
                SOCIAL DEVELOPMENT EVENTS
              </p>
            </div>
          </Link>

          <p className="max-w-xs text-sm leading-7 text-gray-500 dark:text-gray-400">
            Bringing communities together through kindness, compassion, and
            meaningful social development events.
          </p>
        </div>

        {/* Footer Links */}
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
              {group.title}
            </h3>

            <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
              {group.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-emerald-600 dark:hover:text-emerald-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Our Mission */}
        <div>
          <h3 className="mb-4 font-semibold text-gray-900 dark:text-white">
            Our Mission
          </h3>

          <ul className="space-y-3 text-sm text-gray-500 dark:text-gray-400">
            <li className="flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-emerald-600" />
              Dhaka, Bangladesh
            </li>

            <li>Together for a better community</li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 py-6 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-400">
        © 2026 Hermione. All rights reserved.
      </div>
    </footer>
  );
}
