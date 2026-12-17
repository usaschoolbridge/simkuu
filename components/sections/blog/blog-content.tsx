"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal, StaggerReveal } from "@/components/motion/reveal";
import { fadeUp } from "@/animations/variants";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { blogImageUrl, type BlogPost } from "@/lib/blog-posts";

export type BlogCard = Omit<BlogPost, "body">;


const TAG_COLORS: Record<string, string> = {
  Guide: "bg-blue-50 text-blue-600 border-blue-100",
  Comparison: "bg-purple-50 text-purple-600 border-purple-100",
  Tutorial: "bg-green-50 text-green-600 border-green-100",
  Review: "bg-amber-50 text-amber-600 border-amber-100",
  Education: "bg-cyan-50 text-cyan-600 border-cyan-100",
};

function PostCard({ post, large = false }: { post: BlogCard; large?: boolean }) {
  return (
    <motion.article variants={fadeUp}>
      <Link href={`/blog/${post.slug}`} className="group block h-full">
        <div className={`h-full rounded-2xl bg-white border border-black/[0.06] shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden ${large ? "flex flex-col md:flex-row" : ""}`}>
          <div className={`relative overflow-hidden bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50 ${large ? "md:w-2/5 h-48 md:h-auto md:min-h-64" : "h-44"}`}>
            <Image
              src={blogImageUrl(post.image, 800, 500)}
              alt={post.image.alt}
              fill
              unoptimized
              sizes={large ? "(min-width: 768px) 40vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className={`p-6 flex flex-col ${large ? "flex-1" : ""}`}>
            <div className="flex items-center gap-3 mb-3">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${TAG_COLORS[post.tag] ?? ""}`}>{post.tag}</span>
              <span className="flex items-center gap-1 text-xs text-black/30"><Clock className="w-3 h-3" /> {post.readTime} min read</span>
            </div>
            <h2 className={`font-display font-bold text-black leading-tight mb-2 group-hover:text-gradient transition-all ${large ? "text-2xl md:text-3xl" : "text-lg"}`}>{post.title}</h2>
            <p className="text-sm text-black/50 leading-relaxed flex-1 mb-4">{post.excerpt}</p>
            <div className="flex items-center justify-between">
              <span className="text-xs text-black/30">{post.date}</span>
              <span className="flex items-center gap-1 text-sm font-semibold text-blue-600 group-hover:gap-2 transition-all">Read more <ArrowRight className="w-3.5 h-3.5" /></span>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export function BlogContent({ posts }: { posts: BlogCard[] }) {
  const featured = posts.filter((p) => p.featured);
  const rest = posts.filter((p) => !p.featured);

  return (
    <section className="pt-32 pb-16">
      <div className="container-xl">
        <div className="text-center mb-14">
          <Reveal variant="fadeUp">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-sm font-medium mb-6">
              <BookOpen className="w-3.5 h-3.5" /> Blog
            </div>
          </Reveal>
          <Reveal variant="fadeUp" delay={0.1}>
            <h1 className="font-display text-5xl md:text-6xl font-black text-black tracking-tight mb-4">
              eSIM insights & <span className="text-gradient">guides</span>
            </h1>
          </Reveal>
          <Reveal variant="fadeUp" delay={0.2}>
            <p className="text-xl text-black/50 max-w-xl mx-auto">Tips, comparisons, and tutorials from the team that lives and breathes eSIM.</p>
          </Reveal>
        </div>
        <StaggerReveal className="grid grid-cols-1 gap-5 mb-5">
          {featured.map((p) => <PostCard key={p.slug} post={p} large />)}
        </StaggerReveal>
        <StaggerReveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => <PostCard key={p.slug} post={p} />)}
        </StaggerReveal>
      </div>
    </section>
  );
}
