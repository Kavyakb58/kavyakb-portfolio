"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import Container from "./Container";

const navLinks = [
  { name: "QA Dashboard", href: "/qa-dashboard" },
  { name: "Skills", href: "/skills" },
  { name: "Experience", href: "/experience" },
  { name: "Projects", href: "/projects" },
  { name: "What I Do", href: "/what-i-do" },
  // { name: "Resources", href: "/resources" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <Container>
        <nav className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="text-3xl font-bold text-indigo-600"
          >
            Kavya KB
          </Link>

          {/* Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={clsx(
                  "relative pb-1 text-lg transition-colors duration-200",
                  pathname === item.href
                    ? "font-semibold text-indigo-600"
                    : "text-gray-700 hover:text-indigo-600"
                )}
              >
                {item.name}

                {pathname === item.href && (
                  <span className="absolute bottom-0 left-0 h-0.5 w-full rounded-full bg-indigo-600" />
                )}
              </Link>
            ))}
          </div>
        </nav>
      </Container>
    </header>
  );
}