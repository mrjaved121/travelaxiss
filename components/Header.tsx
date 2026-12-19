"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Menu, X, MessageCircle, ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import { MobileVisitVisaMenu, VisitVisaMegaMenu } from "@/components/VisitVisaMegaMenu";

const MOBILE_NAV_PANEL_ID = "primary-navigation-mobile";

type NavItem = { name: string; path: string };
type NavGroup = { name: string; items: NavItem[] };

const navGroups: NavGroup[] = [
  {
    name: "Destinations",
    items: [
      { name: "Dubai Visit Visa", path: "/visit-visa/uae" },
      { name: "UK Visit Visa", path: "/visit-visa/uk" },
      { name: "USA Visit Visa", path: "/visit-visa/usa" },
      { name: "Canada Visit Visa", path: "/visit-visa/canada" },
      { name: "Australia Visit Visa", path: "/visit-visa/australia" },
      { name: "Schengen Visit Visa", path: "/visit-visa/schengen" },
      { name: "All Destinations", path: "/destinations" },
    ],
  },
  {
    name: "Resources",
    items: [
      { name: "Blog", path: "/blog" },
      { name: "FAQs", path: "/faq" },
      { name: "About", path: "/about" },
    ],
  },
];

function NavDropdown({
  group,
  isActive,
}: {
  group: NavGroup;
  isActive: (path: string) => boolean;
}) {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggerId = useId();

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const groupIsActive = group.items.some((item) => isActive(item.path));

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        id={triggerId}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className={`nav-link inline-flex items-center gap-1 transition-colors rounded-sm focus-visible:outline-offset-4 ${
          groupIsActive ? "is-active" : "hover:text-teal-800"
        }`}
      >
        {group.name}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {/* Always rendered (hidden until opened) so the links exist in the static HTML for crawlers. */}
      <div
        role="menu"
        aria-labelledby={triggerId}
        className={`absolute left-0 top-full pt-3 z-50 ${open ? "" : "hidden"}`}
      >
        <div
          className="min-w-[220px] rounded-2xl shadow-lg py-2 bg-white"
          style={{ border: "1px solid var(--card-line)" }}
        >
          {group.items.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium transition-colors hover:bg-surface-soft"
              style={{ color: isActive(item.path) ? "var(--teal)" : "#10254A" }}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileNavGroup({
  group,
  isActive,
  onNavigate,
}: {
  group: NavGroup;
  isActive: (path: string) => boolean;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <li>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={panelId}
        className="nav-link w-full flex items-center justify-between px-4 py-2 transition-colors rounded-sm hover:text-teal-800"
      >
        <span>{group.name}</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open ? (
        <ul id={panelId} className="flex flex-col space-y-1 pl-4 list-none m-0 pb-2">
          {group.items.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                onClick={onNavigate}
                className={`nav-link block px-4 py-2 text-sm transition-colors rounded-sm ${
                  isActive(item.path) ? "is-active" : "hover:text-teal-800"
                }`}
                aria-current={isActive(item.path) ? "page" : undefined}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

export default function Header() {
  const pathname = usePathname();
  const navLabelId = useId();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const phoneNumber = "+971589867555";
  // The message names the page the visitor was reading, so every WhatsApp lead shows where it came from.
  const whatsappLink = `https://wa.me/${phoneNumber.replace(/\+/g, "")}?text=${encodeURIComponent(
    `Hello Travelaxis, I need help with a visa. I was reading this page: travelaxis.me${pathname || "/"}`
  )}`;

  const isActive = (path: string) => pathname === path;

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-[#E3EAF3]/80 bg-white/90 shadow-[0_1px_12px_rgba(16,37,74,0.05)] backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[4.5rem]">
          <Link
            href="/"
            className="flex items-center rounded-sm"
            aria-label="Travelaxis home"
          >
            <img
              src="/travelaxis-logo.webp"
              alt="Travelaxis"
              width={300}
              height={100}
              className="h-9 w-auto sm:h-10"
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-7" aria-label="Primary">
            <VisitVisaMegaMenu />
            {navGroups.map((group) => (
              <NavDropdown key={group.name} group={group} isActive={isActive} />
            ))}
            <Link
              href="/apply"
              className={`nav-link transition-colors rounded-sm ${
                isActive("/apply") ? "is-active" : "hover:text-teal-800"
              }`}
              aria-current={isActive("/apply") ? "page" : undefined}
            >
              Submit Documents
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-11 h-11 flex items-center justify-center rounded-full border-2 transition-all hover:opacity-80"
              style={{ borderColor: "#E3EAF3", color: "#25D366" }}
              aria-label="Chat with Travelaxis on WhatsApp (opens in a new tab)"
            >
              <MessageCircle className="w-5 h-5" aria-hidden />
            </a>
            <Link
              href="/consultation/"
              className="btn flex items-center gap-2 px-5 py-3 rounded-xl bg-teal-700 font-bold text-white hover:bg-teal-800 transition-all shadow-sm hover:-translate-y-0.5 hover:shadow-md"
            >
              <CalendarDays className="w-4 h-4" aria-hidden />
              <span>Book consultation</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-sm"
            style={{ color: "#10254A" }}
            aria-expanded={mobileMenuOpen}
            aria-controls={MOBILE_NAV_PANEL_ID}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden />
            ) : (
              <Menu className="w-6 h-6" aria-hidden />
            )}
          </button>
        </div>

        {mobileMenuOpen ? (
          <div
            id={MOBILE_NAV_PANEL_ID}
            className="lg:hidden py-4 border-t border-[#E3EAF3]"
            role="navigation"
            aria-labelledby={navLabelId}
          >
            <p id={navLabelId} className="sr-only">
              Mobile site menu
            </p>
            <ul className="flex flex-col space-y-1 list-none p-0 m-0">
              <MobileVisitVisaMenu onNavigate={() => setMobileMenuOpen(false)} />
              {navGroups.map((group) => (
                <MobileNavGroup
                  key={group.name}
                  group={group}
                  isActive={isActive}
                  onNavigate={() => setMobileMenuOpen(false)}
                />
              ))}
              <li>
                <Link
                  href="/apply"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`nav-link block px-4 py-2 transition-colors rounded-sm ${
                    isActive("/apply") ? "is-active" : "hover:text-teal-800"
                  }`}
                  aria-current={isActive("/apply") ? "page" : undefined}
                >
                  Submit Documents
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className={`nav-link block px-4 py-2 transition-colors rounded-sm ${
                    isActive("/contact") ? "is-active" : "hover:text-teal-800"
                  }`}
                  aria-current={isActive("/contact") ? "page" : undefined}
                >
                  Contact
                </Link>
              </li>
              <li className="pt-2">
                <Link
                  href="/consultation/"
                  onClick={() => setMobileMenuOpen(false)}
                  className="btn mx-4 flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-teal-700 font-bold text-white hover:bg-teal-800 transition-colors"
                >
                  <CalendarDays className="w-4 h-4" aria-hidden />
                  <span>Book consultation</span>
                </Link>
              </li>
              <li className="px-4 pt-2">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center justify-center gap-2 py-2 text-sm font-semibold"
                  style={{ color: "#25D366" }}
                  aria-label="Chat with Travelaxis on WhatsApp (opens in a new tab)"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden />
                  WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        ) : null}
      </div>
      </div>
    </header>
  );
}
