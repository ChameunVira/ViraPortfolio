import { BlogCard } from '@/components/sections/BlogCard';
import { Section } from '@/components/ui/Section';
import { StaggerMotion, StaggerItem, Motion } from '@/components/ui/Motion';
import { blogPosts } from '@/data/blogData';

export function BlogSection() {
  return (
    <Section id="blog" title="Blog" note="// stuff i actually wrote">
      <Motion delay={0.1}>
        <div className="mb-8 flex items-center justify-between border-b border-dashed border-ink/20 pb-4">
          <p className="font-sans text-body-sm text-ink-soft max-w-lg">
            Notes on building, shipping, and learning — from KHQR payments to Spring Boot migrations.
          </p>
          <span className="font-hand text-hand-note text-red-500/90 rotate-1">// fresh ideas ✦</span>
        </div>
      </Motion>

      <StaggerMotion className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={0.09}>
        {blogPosts.map((post) => (
          <StaggerItem key={post.slug}>
            <BlogCard post={post} />
          </StaggerItem>
        ))}
      </StaggerMotion>
    </Section>
  );
}
