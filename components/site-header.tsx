import Link from "next/link";
import Image from "next/image";
import { getCurrentUser } from "@/lib/auth";
import type { UserRecord } from "@/lib/store";
import mwangiLogo from "@/assets/mwangi-logo.png";

export async function SiteHeader({ user: initialUser }: { user?: UserRecord | null } = {}) {
  const user = initialUser === undefined ? await getCurrentUser() : initialUser;
  const links = [
    { href: "#about", label: "About" },
    { href: "#levels", label: "Levels" },
    { href: "#membership", label: "Membership" },
    { href: "#team", label: "Team" },
    { href: "/dashboard", label: "Dashboard" },
    ...(user?.role === "teacher" || user?.role === "admin"
      ? [{ href: "/teacher-tools", label: "Teacher Tools" }]
      : []),
    ...(user?.role === "admin" ? [{ href: "/admin", label: "Admin" }] : [])
  ];

  return (
    <header className="page-shell nav">
      <Link href="/" className="brand">
        <span className="brand-logo">
          <Image src={mwangiLogo} alt="Teacher Mwangi Academy" fill sizes="190px" priority />
        </span>
      </Link>

      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="nav-link">
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-link">Hi, {user.fullName.split(" ")[0]}</span>
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="button-secondary button-reset">
                Log out
              </button>
            </form>
          </>
        ) : (
          <>
            <Link href="/login" className="nav-link">
              Sign in
            </Link>
            <Link href="/signup" className="button">
              Create account
            </Link>
          </>
        )}
      </div>

      <details className="mobile-nav-menu">
        <summary>Menu <span aria-hidden="true">☰</span></summary>
        <div className="mobile-nav-panel">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="mobile-nav-link">
              {link.label}
            </Link>
          ))}
          {user ? (
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="mobile-nav-action">Log out</button>
            </form>
          ) : (
            <>
              <Link href="/login" className="mobile-nav-link">Sign in</Link>
              <Link href="/signup" className="mobile-nav-action">Create account</Link>
            </>
          )}
        </div>
      </details>
    </header>
  );
}
