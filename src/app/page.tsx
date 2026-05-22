"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const navRef = useRef<HTMLElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    let cleanupLenis: (() => void) | null = null;

    async function initAnimations() {
      const { default: Lenis } = await import("@studio-freight/lenis");
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      // Lenis smooth scroll
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      let rafId: number;
      function raf(time: number) {
        lenis.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      cleanupLenis = () => {
        cancelAnimationFrame(rafId);
        lenis.destroy();
      };

      // Connect Lenis to ScrollTrigger
      lenis.on("scroll", ScrollTrigger.update);

      // Nav shadow on scroll
      const nav = navRef.current;
      if (nav) {
        ScrollTrigger.create({
          start: "top-=80",
          onUpdate: (self) => {
            if (self.scroll() > 50) {
              nav.style.boxShadow = "0 1px 20px rgba(0,0,0,0.08)";
            } else {
              nav.style.boxShadow = "none";
            }
          },
        });
      }

      // Hero headline scale on scroll
      if (heroHeadlineRef.current) {
        gsap.to(heroHeadlineRef.current, {
          scale: 0.92,
          opacity: 0.5,
          scrollTrigger: {
            trigger: heroHeadlineRef.current,
            start: "top 30%",
            end: "bottom top",
            scrub: 1,
          },
        });
      }

      // Section fade-in animations
      const sections = document.querySelectorAll(".section-animate");
      sections.forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    }

    initAnimations();

    return () => {
      cleanupLenis?.();
    };
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] font-sans">
      {/* ─── Navigation ─── */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300"
        style={{ boxShadow: "none" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-1">
            <span className="font-serif text-2xl font-bold tracking-tight text-[#0A0A0A]">
              Pixel Gild
            </span>
            <span
              className="w-2 h-2 rounded-full bg-[#E82020] inline-block"
              style={{ marginBottom: "12px", marginLeft: "2px" }}
            />
          </div>

          {/* Nav links */}
          <div className="hidden md:flex items-center gap-8">
            {[
              { label: "Work", id: "work" },
              { label: "Services", id: "services" },
              { label: "Process", id: "process" },
              { label: "Pricing", id: "pricing" },
              { label: "Contact", id: "contact" },
            ].map(({ label, id }) => (
              <button
                key={label}
                onClick={() => scrollTo(id)}
                className="text-sm font-medium text-[#666666] hover:text-[#0A0A0A] transition-colors"
              >
                {label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("contact");
            }}
            className="bg-[#E82020] text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-[#c91b1b] transition-colors"
          >
            Start a Project →
          </a>
        </div>
      </nav>

      {/* ─── Hero ─── */}
      <section
        id="work"
        className="min-h-screen pt-24 flex items-center bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 py-16 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Left: 60% */}
            <div className="flex-1 lg:max-w-[60%]">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#E82020] mb-6">
                Web Design &amp; Digital Integration
              </p>
              <h1
                ref={heroHeadlineRef}
                className="text-5xl xl:text-7xl font-bold leading-[1.06] tracking-tight text-[#0A0A0A] mb-7"
              >
                We build websites
                <br />
                that earn
                <br />
                their keep.
              </h1>
              <p className="text-lg text-[#666666] mb-10 max-w-xl leading-relaxed">
                Premium design. Seamless integration.
                <br />
                Flat pricing. No surprises.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#pricing"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("pricing");
                  }}
                  className="bg-[#E82020] text-white font-semibold px-8 py-4 rounded-full hover:bg-[#c91b1b] transition-colors text-sm"
                >
                  Start the Build — $500 →
                </a>
                <button
                  onClick={() => scrollTo("services")}
                  className="border-2 border-[#E82020] text-[#E82020] font-semibold px-8 py-4 rounded-full hover:bg-[#FFF0F0] transition-colors text-sm"
                >
                  See Our Work
                </button>
              </div>
            </div>

            {/* Right: 40% — Spline placeholder */}
            <div className="lg:max-w-[40%] w-full">
              <div className="spline-placeholder w-full rounded-2xl flex flex-col items-center justify-center" style={{ minHeight: "480px" }}>
                <div className="text-center">
                  <div className="text-5xl mb-4 opacity-20 text-[#E82020]">◈</div>
                  <p className="text-[#9ca3af] italic text-sm">3D Scene — Spline</p>
                  <p className="text-[#c4b5b5] text-xs mt-1">Spline export drops in here</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Proof Strip ─── */}
      <section className="bg-[#E82020] text-white section-animate">
        <div className="max-w-7xl mx-auto px-6 py-14">
          <p className="text-center italic text-xl lg:text-2xl font-light mb-10 text-red-100">
            &ldquo;Every pixel placed with purpose. Every integration built to last.&rdquo;
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-10 sm:gap-20">
            {[
              { stat: "48hr", label: "Turnaround" },
              { stat: "100%", label: "Flat Pricing" },
              { stat: "Zero", label: "Hidden Fees" },
            ].map(({ stat, label }) => (
              <div key={label} className="text-center">
                <p className="text-4xl font-bold">{stat}</p>
                <p className="text-red-200 text-xs mt-2 uppercase tracking-widest font-semibold">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Services / Pricing ─── */}
      <section id="services" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 section-animate">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E82020] mb-3">
              Packages
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Two packages. Both exceptional.
            </h2>
          </div>

          <div
            id="pricing"
            className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto section-animate"
          >
            {/* Card 1 — Signature */}
            <div className="border-2 border-[#E82020] rounded-2xl p-8 bg-white flex flex-col">
              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#666666] mb-3">
                  The Signature Build
                </p>
                <p className="text-5xl font-bold text-[#0A0A0A] mb-1">
                  $500
                </p>
                <p className="text-[#666666] text-sm">One-time. Flat rate.</p>
              </div>

              <ul className="flex-1 mb-8 space-y-3">
                {[
                  "Custom design — no templates",
                  "Mobile responsive",
                  "5 pages included",
                  "Basic contact form",
                  "10-day delivery",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-[#0A0A0A]"
                  >
                    <span className="text-[#E82020] font-bold mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="block text-center border-2 border-[#E82020] text-[#E82020] font-semibold py-4 rounded-full hover:bg-[#FFF0F0] transition-colors text-sm"
              >
                Start the Build →
              </a>
            </div>

            {/* Card 2 — Complete Package */}
            <div className="bg-[#E82020] text-white rounded-2xl p-8 flex flex-col relative overflow-hidden">
              <div className="absolute top-6 right-6">
                <span className="bg-white text-[#E82020] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              </div>

              <div className="mb-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-red-200 mb-3">
                  The Complete Package
                </p>
                <p className="text-5xl font-bold mb-1">$750</p>
                <p className="text-red-200 text-sm">One-time. Flat rate.</p>
              </div>

              <ul className="flex-1 mb-8 space-y-3">
                {[
                  "Everything in Signature",
                  "Email platform integration",
                  "CRM / platform setup",
                  "Analytics setup",
                  "Post-launch support",
                  "14-day delivery",
                ].map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-3 text-sm text-white"
                  >
                    <span className="font-bold mt-0.5 flex-shrink-0 text-red-200">
                      ✓
                    </span>
                    {feat}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="block text-center bg-white text-[#E82020] font-semibold py-4 rounded-full hover:bg-red-50 transition-colors text-sm"
              >
                Get the Full Package →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Why Pixel Gild ─── */}
      <section className="bg-[#F5F5F5] py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 section-animate">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E82020] mb-3">
              Why Us
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              The Pixel Gild difference.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 section-animate">
            {[
              {
                icon: "✦",
                title: "Crafted, Not Templated",
                desc: "Every site is designed from scratch for your brand. No theme shops, no Squarespace drag-and-drop. Real code. Real craft.",
              },
              {
                icon: "⚡",
                title: "Integrated, Not Isolated",
                desc: "Your website talks to your tools — CRMs, email platforms, analytics, forms. Everything connected, everything working.",
              },
              {
                icon: "◈",
                title: "Delivered, Not Abandoned",
                desc: "We ship on schedule and stay through launch. Flat fees mean our incentives align with yours — done right, on time.",
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-2xl p-8 shadow-sm">
                <div className="text-3xl text-[#E82020] mb-5">{icon}</div>
                <h3 className="text-xl font-bold mb-3 text-[#0A0A0A]">
                  {title}
                </h3>
                <p className="text-[#666666] leading-relaxed text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Process ─── */}
      <section id="process" className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 section-animate">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#E82020] mb-3">
              How It Works
            </p>
            <h2 className="text-4xl lg:text-5xl font-bold tracking-tight">
              Simple. Proven. Fast.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 section-animate">
            {[
              {
                num: "01",
                step: "Discovery",
                desc: "We learn your brand, goals, and audience. A focused brief so nothing gets lost in translation.",
              },
              {
                num: "02",
                step: "Design",
                desc: "Custom mockups crafted to your identity. You review, we refine. No cookie-cutter layouts.",
              },
              {
                num: "03",
                step: "Build",
                desc: "Clean code, fast performance, full integration. Every element built for the real web.",
              },
              {
                num: "04",
                step: "Launch",
                desc: "We go live, we monitor, we hand off with full documentation. You own everything.",
              },
            ].map(({ num, step, desc }) => (
              <div key={num}>
                <p
                  className="text-7xl font-bold leading-none mb-2 select-none"
                  style={{ color: "#FFF0F0" }}
                >
                  {num}
                </p>
                <h3 className="text-xl font-bold mb-3 text-[#0A0A0A]">
                  {step}
                </h3>
                <p className="text-[#666666] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <p className="text-center text-[#E82020] font-semibold text-sm mt-14 section-animate">
            Most projects complete in 10–14 business days
          </p>
        </div>
      </section>

      {/* ─── Closing CTA ─── */}
      <section
        id="contact"
        className="bg-[#E82020] text-white py-28 section-animate"
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl lg:text-5xl font-bold tracking-tight mb-5 leading-tight">
            Ready to build something
            <br />
            that works?
          </h2>
          <p className="text-red-200 mb-10 text-lg">
            No retainers. No hidden fees. No scope creep.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="mailto:hello@pixelgild.com?subject=Start the Build — $500"
              className="bg-white text-[#E82020] font-bold px-9 py-4 rounded-full hover:bg-red-50 transition-colors text-sm"
            >
              Start the Build — $500 →
            </a>
            <a
              href="mailto:hello@pixelgild.com?subject=Full Package — $750"
              className="bg-white text-[#E82020] font-bold px-9 py-4 rounded-full hover:bg-red-50 transition-colors text-sm"
            >
              Full Package — $750 →
            </a>
          </div>
        </div>
      </section>

      {/* ─── Footer ─── */}
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            {/* Logo + tagline */}
            <div>
              <div className="flex items-center gap-1 mb-2">
                <span className="font-serif text-xl font-bold text-[#0A0A0A]">
                  Pixel Gild
                </span>
                <span
                  className="w-1.5 h-1.5 rounded-full bg-[#E82020] inline-block"
                  style={{ marginBottom: "10px", marginLeft: "2px" }}
                />
              </div>
              <p className="text-[#666666] text-sm italic">
                Where craft meets code.
              </p>
            </div>

            {/* Nav */}
            <div className="flex flex-wrap gap-6">
              {[
                { label: "Work", id: "work" },
                { label: "Services", id: "services" },
                { label: "Process", id: "process" },
                { label: "Pricing", id: "pricing" },
                { label: "Contact", id: "contact" },
              ].map(({ label, id }) => (
                <button
                  key={label}
                  onClick={() => scrollTo(id)}
                  className="text-sm text-[#666666] hover:text-[#0A0A0A] transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Email */}
            <div>
              <a
                href="mailto:hello@pixelgild.com"
                className="text-[#E82020] text-sm font-medium hover:underline"
              >
                hello@pixelgild.com
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-gray-100 text-center">
            <p className="text-[#666666] text-xs">
              © 2026 Pixel Gild. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
