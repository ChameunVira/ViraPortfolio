import { StaggerMotion, StaggerItem } from '@/components/ui/Motion';
import { Section } from '@/components/ui/Section';
import { TechChip } from '@/components/ui/TechChip';
import { techCategories, techSkills } from '@/data/techSkillData';

export function StackSection() {
  return (
    <Section id="stack" title="Stack" note="hover a chip, it colors in ✦">
      <StaggerMotion className="grid gap-8 sm:grid-cols-2" staggerDelay={0.1}>
        {techCategories.map((category) => (
          <StaggerItem key={category}>
            <h3 className="mb-3 font-mono text-mono-tag text-ink-soft">{category}</h3>
            <ul className="flex flex-wrap gap-2">
              {techSkills
                .filter((skill) => skill.category === category)
                .map((skill) => (
                  <TechChip key={skill.id} tech={skill} />
                ))}
            </ul>
          </StaggerItem>
        ))}
      </StaggerMotion>
    </Section>
  );
}
