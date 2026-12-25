/**
 * @file apps/public/src/app/page.tsx
 * @description
 * HODOS LAB Standalone Public Home Page (`/`).
 * Contains zero subpages or dropdowns; renders the 7 required sections in order:
 *   1. Hero Section ("Where Skills Meet Industry")
 *   2. Who We Are
 *   3. What We Offer
 *   4. From Learning to Building
 *   5. Our Partners (Partner Logo Bar)
 *   6. Featured Projects
 *   7. Latest News
 */
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroToWhoWeAre } from "@/components/sections/home/HeroToWhoWeAre";
import { WhatWeOfferSection } from "@/components/sections/home/WhatWeOfferSection";
import { LearningToBuildingSection } from "@/components/sections/home/LearningToBuildingSection";
import { OurPartnersSection } from "@/components/sections/home/OurPartnersSection";
import { FeaturedProjectsSection } from "@/components/sections/home/FeaturedProjectsSection";
import { LatestNewsSection } from "@/components/sections/home/LatestNewsSection";
import {
  getFeaturedProjects,
  getPublicNews,
} from "@/lib/contentService";

const OFFERINGS = [
  {
    num: "01",
    title: "Hands-on Technical Workshops",
    description:
      "Practical learning sessions using modern tools and industry-relevant technologies.",
  },
  {
    num: "02",
    title: "Expert Mentorship",
    description:
      "Direct technical guidance and project supervision from experienced industry professionals.",
  },
  {
    num: "03",
    title: "Real-World Projects",
    description:
      "Opportunities to work on practical project briefs and develop functional prototypes.",
  },
  {
    num: "04",
    title: "Technical Competitions",
    description:
      "Team-based challenges and technical sprints that encourage innovation, creativity, and problem-solving.",
  },
  {
    num: "05",
    title: "Professional Portfolio Development",
    description:
      "Working demonstrations and documented projects that showcase students' technical abilities and practical experience.",
  },
  {
    num: "06",
    title: "Industry & Academic Collaboration",
    description:
      "Connections with industry partners, university faculties, and external organisations to create opportunities for learning, innovation, and growth.",
  },
];

const JOURNEY_STAGES = [
  {
    stage: "Stage 01",
    title: "Practice",
    desc: "Sessions to build and test projects.",
  },
  {
    stage: "Stage 02",
    title: "Mentors",
    desc: "Direct guidance from vetted experts.",
  },
  {
    stage: "Stage 03",
    title: "Industry",
    desc: "Real project briefs through Bridge Hub.",
  },
  {
    stage: "Stage 04",
    title: "Proof",
    desc: "Working demonstrations and documented projects that showcase students' abilities.",
  },
];

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(3);
  const latestNews = getPublicNews();

  return (
    <div>
      {/* 1 & 2. SCROLL-DRIVEN HERO -> WHO WE ARE STAGE */}
      <HeroToWhoWeAre />

      {/* 3. WHAT WE OFFER */}
      <WhatWeOfferSection />

      {/* 4. FROM LEARNING TO BUILDING */}
      <LearningToBuildingSection />

      {/* 5. OUR PARTNERS */}
      <OurPartnersSection />

      {/* 6. FEATURED PROJECTS */}
      <FeaturedProjectsSection projects={featuredProjects} />

      {/* 7. LATEST NEWS (No categories/filters) */}
      <LatestNewsSection news={latestNews} />
    </div>
  );
}
