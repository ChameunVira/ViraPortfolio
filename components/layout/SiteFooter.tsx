import { ArrowUpRight } from 'lucide-react';
import { profile } from '@/data/profileData';

const SHORT_COMMIT_LENGTH = 7;
const SHORT_DEPLOYMENT_ID_LENGTH = 10;

const buildDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Phnom_Penh',
});

const buildDate = new Date();

const environmentDotClassNames: Record<string, string> = {
  production: 'bg-open-to-work',
  preview: 'bg-amber-500',
  development: 'bg-ink-soft',
};

function getBuildInfo() {
  const {
    VERCEL_ENV: environment = 'development',
    VERCEL_GIT_COMMIT_SHA: commitSha,
    VERCEL_DEPLOYMENT_ID: deploymentId,
    VERCEL_GIT_REPO_OWNER: repoOwner,
    VERCEL_GIT_REPO_SLUG: repoSlug,
  } = process.env;

  const repositoryUrl = repoOwner && repoSlug ? `https://github.com/${repoOwner}/${repoSlug}` : profile.githubUrl;

  return {
    environment,
    repositoryUrl,
    shortCommit: commitSha?.slice(0, SHORT_COMMIT_LENGTH) ?? null,
    commitUrl: commitSha ? `${repositoryUrl}/commit/${commitSha}` : null,
    shortDeploymentId: deploymentId?.slice(0, SHORT_DEPLOYMENT_ID_LENGTH) ?? null,
  };
}

export function SiteFooter() {
  const { environment, repositoryUrl, shortCommit, commitUrl, shortDeploymentId } = getBuildInfo();

  return (
    <footer className="border-t border-ink bg-paper">
      <div className="page-container flex flex-col gap-1 py-6 font-mono text-mono-tag text-ink-soft sm:flex-row sm:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{profile.location}</p>
      </div>

      <div className="page-container border-t border-dashed border-ink/20 py-3">
        <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-ink-soft/80">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden="true"
              className={`size-1.5 rounded-full ${environmentDotClassNames[environment] ?? 'bg-ink-soft'}`}
            />
            {environment === 'development' ? 'local' : environment}
          </span>

          {shortCommit && commitUrl ? (
            <a
              href={commitUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="View this commit on GitHub"
              className="underline-offset-4 hover:text-pen hover:underline"
            >
              {shortCommit}
            </a>
          ) : (
            <span>no commit</span>
          )}

          {shortDeploymentId && <span title="Deployment id">{shortDeploymentId}</span>}

          <span>built {buildDateFormatter.format(buildDate)}</span>

          <a
            href={repositoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 underline-offset-4 hover:text-pen hover:underline"
          >
            source
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </a>
        </p>
      </div>
    </footer>
  );
}
