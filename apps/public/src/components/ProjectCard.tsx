/**
 * @file apps/public/src/components/ProjectCard.tsx
 * @description
 * Displays a student-built HODOS LAB project with:
 * - Website screenshot / visual preview frame
 * - Category badge (`Software` | `AI` | `Other`) + optional `Coming Soon` badge
 * - Direct links to GitHub, LinkedIn, and Live Site
 * - Expandable "Project Team" drawer showing each builder's role, bio, and links
 */
"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Users,
} from "lucide-react";
import type { ProjectItem } from "@hodos/shared";
import { StatusBadge } from "./StatusBadge";

export function ProjectCard({ project }: { project: ProjectItem }) {
  // Controls the inline team-member breakdown inside this card
  const [showBuilders, setShowBuilders] = useState(false);

  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-burgundy/12 bg-cream transition-shadow hover:shadow-md">
      {/* Website screenshot / preview frame */}
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-burgundy/10 bg-burgundy/5">
        {project.websiteScreenshot ? (
          <img
            src={project.websiteScreenshot}
            alt={`${project.title} website preview`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-burgundy via-burgundy-dark to-charcoal p-5 text-ivory">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-copper/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/30" />
                <span className="h-2.5 w-2.5 rounded-full bg-ivory/20" />
              </div>
              <span className="rounded-full bg-ivory/12 px-2.5 py-0.5 text-[11px] font-medium text-ivory/85">
                Website Preview
              </span>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-copper">
                {project.category}
              </p>
              <p className="mt-1 font-heading text-lg font-semibold leading-snug">
                {project.title}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-burgundy/8 px-3 py-1 text-xs font-semibold text-burgundy">
            {project.category}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-3 text-xl font-bold text-charcoal">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {project.summary}
        </p>

        {/* External links: GitHub, LinkedIn, Live Website */}
        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-burgundy/10 pt-4">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>
          )}
          {project.linkedinUrl && (
            <a
              href={project.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-charcoal transition-colors hover:border-burgundy hover:text-burgundy"
            >
              <Globe className="h-3.5 w-3.5" />
              Site
              <ExternalLink className="h-3 w-3 opacity-60" />
            </a>
          )}
        </div>

        {/* Project Team (builders) expandable section */}
        {project.builders.length > 0 && (
          <div className="mt-4 border-t border-burgundy/10 pt-4">
            <button
              type="button"
              onClick={() => setShowBuilders((prev) => !prev)}
              aria-expanded={showBuilders}
              className="flex w-full items-center justify-between rounded-xl bg-ivory px-3.5 py-2.5 text-left text-xs font-semibold text-burgundy transition-colors hover:bg-burgundy/8"
            >
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-copper" />
                Project Team ({project.builders.length}{" "}
                {project.builders.length === 1 ? "Builder" : "Builders"})
              </span>
              {showBuilders ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>

            {showBuilders && (
              <ul className="mt-3 space-y-2.5">
                {project.builders.map((builder) => (
                  <li
                    key={builder.id}
                    className="rounded-xl border border-burgundy/10 bg-ivory p-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-charcoal">
                          {builder.name}
                        </p>
                        <p className="text-xs font-medium text-copper">
                          {builder.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        {builder.githubUrl && (
                          <a
                            href={builder.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${builder.name} GitHub`}
                            className="rounded-md p-1 text-muted hover:bg-burgundy/8 hover:text-burgundy"
                          >
                            <Github className="h-3.5 w-3.5" />
                          </a>
                        )}
                        {builder.linkedinUrl && (
                          <a
                            href={builder.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${builder.name} LinkedIn`}
                            className="rounded-md p-1 text-muted hover:bg-burgundy/8 hover:text-burgundy"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">
                      {builder.bio}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
