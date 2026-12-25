import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Clock, CalendarDays } from 'lucide-react';
import { Annotation } from '@/components/ui/Annotation';
import { BackLink } from '@/components/ui/BackLink';
import { BlogBody } from '@/components/ui/BlogBody';
import { BlogTagList } from '@/components/ui/BlogTagList';
import { CopyMenu } from '@/components/ui/CopyMenu';
import { NextUpLink } from '@/components/ui/NextUpLink';
import { SketchDivider } from '@/components/ui/SketchDivider';
import { Tape } from '@/components/ui/Tape';
import { blogPosts, getBlogPostBySlug } from '@/data/blogData';
import { getPostCopyOptions } from '@/lib/blogExport';
import { formatBlogDate } from '@/lib/format';

interface BlogPageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) return { title: 'Post not found' };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.date,
      images: [{ url: post.cover, alt: post.coverAlt }],
    },
  };
}

function getNextPost(currentSlug: string) {
  if (blogPosts.length < 2) return null;

  const currentPosition = blogPosts.findIndex(({ slug }) => slug === currentSlug);
  return blogPosts[(currentPosition + 1) % blogPosts.length];
}

export default async function BlogPostPage({ params }: BlogPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) notFound();

  const nextPost = getNextPost(post.slug);
  const copyOptions = getPostCopyOptions(post, { formatDate: formatBlogDate });

  return (
    <article className="page-container pb-20 pt-8">
      <BackLink href="/#blog">back to blog</BackLink>

      <header className="mt-8">
        <BlogTagList tags={post.tags} variant="detail" ariaLabel="Tags" />

        <h1 className="font-sans text-title text-ink">{post.title}</h1>
        <p className="mt-3 max-w-2xl font-sans text-body text-ink-soft">{post.excerpt}</p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-5 font-mono text-mono-tag text-ink-soft">
          <div className="flex items-center gap-4">
            <time dateTime={post.date} className="inline-flex items-center gap-1.5">
              <CalendarDays size={13} aria-hidden="true" />
              {formatBlogDate(post.date)}
            </time>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} aria-hidden="true" />
              {post.readingTime} min read
            </span>
          </div>
          <CopyMenu options={copyOptions} />
        </div>
      </header>

      <figure className="relative mb-16 mt-10 shadow">
        <Tape className="-top-3 left-10 -rotate-1" />
        <Image
          src={post.cover}
          alt={post.coverAlt}
          width={1920}
          height={1080}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="h-auto max-h-120 w-full border border-ink/20 object-cover"
          preload
          fetchPriority="high"
        />
        <Annotation className="absolute -bottom-10 right-2" tilt="right">
          scroll down ✦
        </Annotation>
      </figure>

      <div className="mt-4 max-w-3xl">
        <BlogBody sections={post.body} />
      </div>

      <div className="my-16">
        <SketchDivider />
      </div>

      {nextPost && <NextUpLink href={`/blog/${nextPost.slug}`} title={nextPost.title} ariaLabel="Next post" />}
    </article>
  );
}
