/**
 * COMPONENT: AlohaSection
 * PURPOSE: Personal introduction section with heading, paragraphs, and contact CTA
 *
 * KEY CONCEPTS:
 * - Centered, max-width content for comfortable reading
 * - Three paragraphs with proper spacing
 * - Contact links (LinkedIn, email) styled as text links
 * - Waving hand animation using Framer Motion (motion.span + animate prop)
 *
 * WAVING HAND ANIMATION:
 * - motion.span wraps the 👋 emoji for rotation animation
 * - transformOrigin: pivot at bottom (wrist) so hand waves around that point
 * - Keyframes: 3 waves with overshoot, then pause (natural "hello!" cadence)
 * - Custom cursor: waving hand on section content (div); links keep pointer for click affordance
 */

"use client";

import { motion } from "framer-motion";
import HorizonDrift from "@/components/backgrounds/HorizonDrift";

export function AlohaSection() {
  const wavingHandCursor = { cursor: "url('/cursors/waving-hand.svg') 16 8, pointer" } as const;

  return (
    <section className="relative bg-[var(--background)] px-6 py-16 lg:px-12 lg:py-20" aria-label="About me">
      <HorizonDrift />
      <div className="relative z-[1]">
        {/* LEARNING: Waving hand cursor on entire content block; links override with cursor-pointer */}
        <div className="mx-auto max-w-3xl">
        {/* LEARNING: Cherry Bomb display font for playful "Aloha" greeting (matches DesignWitAttitudeSection phrase blocks) */}
        <h2 
          className="inline-block text-left text-[48px] leading-none text-white lg:text-[66px]"
          style={{ fontFamily: "var(--font-cherry-bomb), system-ui, sans-serif" }}
        >
          Aloha{" "}
          {/* LEARNING: Natural waving hand - pivot at wrist (bottom), multiple waves, then pause
              - transformOrigin: "55% 85%" = pivot at lower area (wrist), not center
              - Keyframes [0, 20, -5, 20, -5, 20, 0]: 3 waves with slight overshoot
              - Cursor from parent div (waving hand); removed redundant cursor here
          */}
          <motion.span
            className="inline-block"
            style={{ transformOrigin: "55% 85%" }}
            animate={{ rotate: [0, 20, -5, 20, -5, 20, 0] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              repeatDelay: 2,
            }}
          >
            👋
          </motion.span>
        </h2>
        <div className="mt-8 space-y-6 text-lg leading-[140%] text-[var(--foreground)]/90">
          <p>
            I&apos;m Stefan Heißenberg.
            <br />
            Fifteen years designing digital products across agencies, consulting, startups, and enterprise. At{" "}
            {/* LEARNING: Company links with paragraph text color (foreground/90) as default, animated gradient on hover matching LinkedIn/email links */}
            <a
              href="https://doccheck.agency/de/#/homepage"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-[var(--foreground)]/90 underline transition-all duration-200 hover:bg-gradient-to-r hover:from-cyan-400 hover:via-blue-500 hover:to-cyan-400 hover:bg-clip-text hover:text-transparent hover:animate-gradient active:opacity-80"
              style={{ backgroundSize: "300%", ...wavingHandCursor }}
            >
              antwerpes
            </a>{" "}
            and{" "}
            <a
              href="https://www.sunzinet.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-[var(--foreground)]/90 underline transition-all duration-200 hover:bg-gradient-to-r hover:from-cyan-400 hover:via-blue-500 hover:to-cyan-400 hover:bg-clip-text hover:text-transparent hover:animate-gradient active:opacity-80"
              style={{ backgroundSize: "300%", ...wavingHandCursor }}
            >
              sunzinet
            </a>{" "}
            I worked with clients like Bayer, BIONTECH, and OBI. Then I joined{" "}
            <a
              href="https://www.saloodo.com/de/"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer text-[var(--foreground)]/90 underline transition-all duration-200 hover:bg-gradient-to-r hover:from-cyan-400 hover:via-blue-500 hover:to-cyan-400 hover:bg-clip-text hover:text-transparent hover:animate-gradient active:opacity-80"
              style={{ backgroundSize: "300%", ...wavingHandCursor }}
            >
              Saloodo!
            </a>{" "}
            as the founding designer — DHL&apos;s logistics startup where I first learned to connect UX and business
            metrics.
          </p>
          <p>
            From there I designed the initial concept for myDHLi. What started as a concept became the platform
            I shaped for six years as Head of Design, reporting to the VP of Product, owning product
            tracks alongside leading the distributed design team across EMEA. Today I&apos;m a Principal Product
            Designer at Cofinpro, helping a large German bank relaunch its platform.
          </p>
        </div>
        <p className="mt-8 text-lg text-[var(--foreground)]/90">
          Connect on{" "}
          {/* LEARNING: Animated blue gradient link matching "Stefan Heißenberg" text and ghost button styling */}
          <a
            href="https://www.linkedin.com/in/stefanheissenberg/"
            target="_blank"
            rel="noopener noreferrer"
            className="cursor-pointer bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text font-medium text-transparent underline animate-gradient"
            style={{ backgroundSize: "300%", ...wavingHandCursor }}
          >
            LinkedIn
          </a>{" "}
          or write an{" "}
          {/* LEARNING: Animated blue gradient link matching "Stefan Heißenberg" text and ghost button styling */}
          <a
            href="mailto:hallo@stefanheissenberg.de"
            className="cursor-pointer bg-gradient-to-r from-cyan-400 via-blue-500 to-cyan-400 bg-clip-text font-medium text-transparent underline animate-gradient"
            style={{ backgroundSize: "300%", ...wavingHandCursor }}
          >
            email
          </a>
          .
        </p>
        </div>
      </div>
    </section>
  );
}
