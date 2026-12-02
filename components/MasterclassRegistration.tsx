"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import "./MasterclassRegistration.css";
import mwangiLogo from "@/assets/mwangi-logo.png";
import masterclassStudent from "@/assets/tr.jpg";

const MASTERCLASS_DATE = new Date("2026-12-08T09:00:00+03:00").getTime();
const PAYSTACK_PAYMENT_LINK = "https://paystack.shop/pay/0zn6rjq69-";

type TimeLeft = { days: number; hours: number; minutes: number; seconds: number };

function getTimeLeft(): TimeLeft {
  const difference = Math.max(0, MASTERCLASS_DATE - Date.now());
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60)
  };
}

function number(value: number) {
  return value.toString().padStart(2, "0");
}

function CountdownBox({ value, label }: { value: number; label: string }) {
  return <div className="masterclass-countdown-box"><strong>{number(value)}</strong><span>{label}</span></div>;
}

export default function MasterclassRegistration() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft());

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <main className="masterclass-page">
      <header className="masterclass-nav">
        <a href="/" className="masterclass-brand" aria-label="Tr. Mwangi Academy home">
          <span className="masterclass-brand-logo">
            <Image src={mwangiLogo} alt="Teacher Mwangi Academy" fill sizes="220px" priority />
          </span>
        </a>
        <nav className="masterclass-nav-links" aria-label="Primary navigation">
          <a href="/">Home</a><a className="is-active" href="/masterclass">Masterclasses</a><a href="/dashboard">Resources</a><a href="/#about">About</a>
        </nav>
        <a href="/login" className="masterclass-account-link"><span aria-hidden="true">●</span>My Account</a>
        <details className="masterclass-mobile-menu">
          <summary>Menu <span aria-hidden="true">☰</span></summary>
          <div className="masterclass-mobile-panel">
            <a href="/">Home</a><a href="/masterclass">Masterclasses</a><a href="/dashboard">Resources</a><a href="/#about">About</a><a className="masterclass-mobile-account" href="/login">My Account</a>
          </div>
        </details>
      </header>

      <section className="masterclass-hero">
        <div className="masterclass-hero-pattern" aria-hidden="true">⌑</div>
        <div className="masterclass-hero-content">
          <div className="masterclass-copy">
            <p className="masterclass-kicker"><span aria-hidden="true">▰</span>Join us for this exclusive masterclass</p>
            <h1><span>Grade 11</span><em>One-on-One</em><span>Interaction</span></h1>
            <p className="masterclass-description">Join me, Tr. Mwangi, for a one-on-one conversation with Grade 11 students as we explore different school cultures and the practices that make some schools stand out in discipline and academic excellence.</p>
            <div className="masterclass-event-details">
              <div className="masterclass-event-detail"><span className="masterclass-event-icon" aria-hidden="true">▣</span><span><small>Date</small><strong>Tuesday,<br />December 8, 2026</strong></span></div>
              <div className="masterclass-event-detail"><span className="masterclass-event-icon masterclass-clock" aria-hidden="true">◷</span><span><small>Time</small><strong>9:00 AM EAT</strong></span></div>
            </div>
            <div className="masterclass-inline-countdown" aria-label="Masterclass countdown"><CountdownBox value={timeLeft.days} label="Days" /><CountdownBox value={timeLeft.hours} label="Hours" /><CountdownBox value={timeLeft.minutes} label="Minutes" /><CountdownBox value={timeLeft.seconds} label="Seconds" /></div>
          </div>

          <div className="masterclass-student-visual"><div className="masterclass-student-aura" /><Image src={masterclassStudent} alt="Grade 11 student ready for the masterclass" fill sizes="(max-width: 1120px) 60vw, 34vw" priority /><p>Don&apos;t Miss Out!</p></div>

          <aside className="masterclass-payment-card">
            <div className="masterclass-payment-heading"><span aria-hidden="true">✦</span>Masterclass Starts In</div>
            <div className="masterclass-payment-countdown" aria-label="Masterclass countdown"><CountdownBox value={timeLeft.days} label="Days" /><CountdownBox value={timeLeft.hours} label="Hours" /><CountdownBox value={timeLeft.minutes} label="Minutes" /><CountdownBox value={timeLeft.seconds} label="Seconds" /></div>
            <p className="masterclass-payment-date"><span aria-hidden="true">▣</span>Tuesday, December 8, 2026 · 9:00 AM EAT</p>
            <p className="masterclass-payment-note"><span aria-hidden="true">✓</span>Complete your registration to unlock access to this exclusive masterclass.</p>
            <a className="masterclass-payment-button" href={PAYSTACK_PAYMENT_LINK}><span aria-hidden="true">▣</span>Continue to Payment<b aria-hidden="true">→</b></a>
            <p className="masterclass-price">KSh 100</p><p className="masterclass-security">▣ Your information is secure and encrypted.</p><p className="masterclass-powered">Powered by <strong>▰ paystack</strong></p>
          </aside>
        </div>
      </section>

      <section className="masterclass-benefits" aria-label="Masterclass benefits">
        <article><span aria-hidden="true">●●●</span><strong>Learn from<br />an Expert</strong></article><article><span aria-hidden="true">★</span><strong>Get Practical<br />Insights</strong></article><article><span aria-hidden="true">↗</span><strong>Excel in<br />Your Studies</strong></article>
      </section>
    </main>
  );
}
