'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight, Clock } from 'lucide-react';
import { Tape } from '@/components/ui/Tape';
import { BlogTagList } from '@/components/ui/BlogTagList';
import { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className="group relative shadow flex flex-col justify-between bg-card transition-all duration-200 hover:-translate-y-1">
      {/* Cover image */}
      <div>
        <div className="relative">
          <Tape className="-top-3 left-1/2 -translate-x-1/2 -rotate-1" />
          <Link
            href={`/blog/${post.slug}`}
            scroll={true}
            // className="inline-flex shrink-0 items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 font-mono text-mono-tag text-paper shadow-sm transition-transform hover:-translate-y-0.5"
          >
            <div className="relative aspect-video overflow-hidden bg-paper shadow-sm">
              <Image
                src={post.cover}
                alt={post.coverAlt}
                width={800}
                height={450}
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-102"
              />
            </div>
          </Link>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-5">
          {/* Tags */}
          <BlogTagList tags={post.tags} variant="card" />

          <h3 className="font-hand text-2xl font-bold leading-tight tracking-wide text-red-600 line-clamp-2">
            {post.title}
          </h3>

          <p className="mt-2 line-clamp-3 font-sans text-body-sm leading-relaxed text-ink-soft">{post.excerpt}</p>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t border-dashed border-ink/20 bg-paper/30 px-4 py-3 sm:px-5">
        <Link
          href={`/blog/${post.slug}`}
          scroll={true}
          className="inline-flex shrink-0 items-center gap-1.5 border border-ink bg-ink px-3 py-1.5 font-mono text-mono-tag text-paper shadow-sm transition-transform hover:-translate-y-0.5"
        >
          <span>read</span>
          <ChevronRight size={14} aria-hidden="true" />
        </Link>

        <span className="ml-auto inline-flex min-w-0 items-center gap-1.5 font-mono text-mono-tag text-ink-soft">
          <Clock size={12} className="shrink-0" aria-hidden="true" />
          <span className="truncate">{post.readingTime} min</span>
        </span>
      </div>
    </article>
  );
}
