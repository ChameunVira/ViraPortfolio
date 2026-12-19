import { techSkills } from '@/data/techSkillData';
import type { TechSkill } from '@/types';

const LANGUAGE_SKILL_ALIASES: Record<string, string> = {
  java: 'java',
  php: 'php',
  blade: 'laravel',
  javascript: 'node',
  typescript: 'typescript',
  tsx: 'react',
  jsx: 'react',
  css: 'tailwind',
  dockerfile: 'docker',
  'c++': 'esp32',
  c: 'esp32',
};

const skillById = new Map<string, TechSkill>(techSkills.map((skill) => [skill.id, skill]));

const skillByLowerName = new Map<string, TechSkill>(techSkills.map((skill) => [skill.name.toLowerCase(), skill]));

export function resolveSkillForLanguage(language: string | null): TechSkill | undefined {
  if (!language) return undefined;

  const normalized = language.trim().toLowerCase();
  const aliasedId = LANGUAGE_SKILL_ALIASES[normalized];

  if (aliasedId && skillById.has(aliasedId)) {
    return skillById.get(aliasedId);
  }

  return skillById.get(normalized) ?? skillByLowerName.get(normalized);
}
