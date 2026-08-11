"use client";

import Link from "next/link";
import { blogPosts } from "@/content/blog";
import { formatCategory } from "@/lib/utils";
import { MotionStagger, MotionStaggerItem } from "@/components/ui/MotionReveal";
import { TiltCard } from "@/components/effects/TiltCard";

export function InsightsGrid() {
  return (
    <MotionStagger className="grid gap-8 md:grid-cols-2">
      {blogPosts.map((post) => (
        <MotionStaggerItem key={post.slug}>
          <TiltCard maxTilt={6} scale={1.02} className="h-full">
            <Link
              href={`/insights/${post.slug}`}
              className="group block glass-card p-8 h-full"
              data-cursor="magnetic"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-accent neo-badge px-2 py-0.5">
                  {formatCategory(post.category)}
                </span>
                <span className="text-xs text-muted">{post.readTime}</span>
              </div>
              <h2 className="text-2xl lg:text-3xl mb-3 group-hover:gradient-text transition-all duration-300">
                {post.title}
              </h2>
              <p className="text-muted leading-relaxed mb-4 text-sm">{post.excerpt}</p>
              <time className="text-xs text-muted uppercase tracking-wider">{post.date}</time>
            </Link>
          </TiltCard>
        </MotionStaggerItem>
      ))}
    </MotionStagger>
  );
}
