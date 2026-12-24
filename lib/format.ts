export function formatProjectTag(projectIndex: number, totalProjects: number): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `[ PROJECT ${pad(projectIndex)} / ${pad(totalProjects)} ]`;
}

export function formatBlogDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
