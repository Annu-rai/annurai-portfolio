import Image from "next/image";
import { IconArrowUpRight, IconBrandGithub, IconLock, IconWorld } from "@tabler/icons-react";
import SectionTitle from "@/components/common/SectionTitle";
import Reveal from "@/components/ui/Reveal";
import {
  PROJECTS,
  ONGOING_PROJECTS,
  OPEN_SOURCE_PROJECTS,
  CLIENT_SITES,
  GITHUB_REPOS,
  GITHUB_PROFILE,
  type Project,
} from "@/data/projects";
import { SOCIALS } from "@/data/social";

const EMAIL = SOCIALS.find((s) => s.label === "Email")?.href ?? "mailto:";

/** Private repos can't be opened by visitors — offer an access request instead of a dead link. */
function requestAccess(repo: string) {
  return `${EMAIL}?subject=${encodeURIComponent(`Access request: ${repo} repository`)}`;
}

function initials(title: string) {
  return title.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase();
}

function Thumbnail({ project }: { project: Project }) {
  return (
    <div className="relative aspect-video overflow-hidden rounded-md border border-slate-700/60 bg-gradient-to-br from-slate-800 to-slate-900 transition group-hover:border-teal-300/40">
      {project.image ? (
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(min-width: 640px) 200px, 100vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="grid h-full w-full place-items-center">
          <span className="text-lg font-bold tracking-widest text-slate-600">
            {initials(project.title)}
          </span>
        </div>
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24">
      <SectionTitle title="Projects" />

      <Reveal>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Featured SaaS Platforms
        </h3>
        <ol className="group/list flex flex-col gap-3">
          {PROJECTS.map((project) => (
            <li
              key={project.title}
              className="group relative grid gap-4 pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50"
            >
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-lg transition motion-reduce:transition-none lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-lg lg:group-hover:shadow-slate-950/50" />

              <div className="z-10 sm:col-span-2">
                <Thumbnail project={project} />
              </div>

              <div className="z-10 sm:col-span-6">
                <h4 className="font-medium leading-snug text-slate-200">
                  <a
                    href={project.liveUrl ?? (project.repoPrivate ? requestAccess(project.title) : project.repoUrl ?? "#")}
                    target="_blank"
                    rel="noreferrer"
                    className="group/link inline-flex items-baseline gap-1 transition-colors hover:text-teal-300 focus-visible:text-teal-300"
                  >
                    <span className="absolute -inset-x-4 -inset-y-4 hidden lg:block" />
                    <span>{project.title}</span>
                    <IconArrowUpRight
                      size={16}
                      className="shrink-0 translate-y-px transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none"
                    />
                  </a>
                </h4>
                <p className="text-xs font-medium uppercase tracking-wide text-teal-300/80">
                  {project.subtitle}
                </p>

                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {project.description}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {project.contributions.map((c) => (
                    <li key={c} className="flex gap-2 text-sm text-slate-400">
                      <span className="mt-px shrink-0 text-teal-300">▹</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>

                {project.repoUrl && !project.repoPrivate && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="relative z-20 mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-teal-300"
                  >
                    <IconBrandGithub size={15} /> Source
                  </a>
                )}
                {project.repoPrivate && (
                  <a
                    href={requestAccess(project.title)}
                    className="relative z-20 mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-teal-300"
                  >
                    <IconLock size={15} /> Private repo · request access
                  </a>
                )}

                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal delay={0.1}>
        <h3 className="mb-4 mt-14 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Ongoing Projects
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {ONGOING_PROJECTS.map((project) => (
            <li key={project.url}>
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full flex-col rounded-lg border border-slate-800 p-4 transition-colors hover:border-teal-300/40 hover:bg-slate-800/40"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span className="text-sm font-medium text-slate-200 transition-colors group-hover:text-teal-300">
                      {project.name}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-amber-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
                      In Progress
                    </span>
                  </span>
                  <IconArrowUpRight
                    size={15}
                    className="shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300 motion-reduce:transition-none"
                  />
                </div>
                <p className="mt-2 text-sm leading-normal text-slate-400">
                  {project.description}
                </p>
                <p className="mt-3 text-xs text-slate-500">{project.stack}</p>
              </a>
            </li>
          ))}
        </ul>

        <h3 className="mb-4 mt-14 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Open Source
        </h3>
        <ul className="grid gap-3 sm:grid-cols-2">
          {OPEN_SOURCE_PROJECTS.map((project) => (
            <li
              key={project.repoUrl}
              className="group flex h-full flex-col rounded-lg border border-slate-800 p-4 transition-colors hover:border-teal-300/40 hover:bg-slate-800/40"
            >
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between gap-2"
              >
                <span className="flex items-center gap-2">
                  <IconBrandGithub size={15} className="shrink-0 text-slate-500" />
                  <span className="text-sm font-medium text-slate-200 transition-colors group-hover:text-teal-300">
                    {project.name}
                  </span>
                </span>
                <IconArrowUpRight
                  size={15}
                  className="shrink-0 text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300 motion-reduce:transition-none"
                />
              </a>
              <p className="mt-2 text-sm leading-normal text-slate-400">
                {project.description}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500">{project.stack}</span>
                {project.releaseUrl && (
                  <a
                    href={project.releaseUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-teal-400/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-teal-300 transition-colors hover:bg-teal-400/20"
                  >
                    Latest Release
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mb-4 mt-14 flex items-baseline justify-between gap-4">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">
            All Projects on GitHub · {GITHUB_REPOS.length} Repositories
          </h3>
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-slate-400 transition-colors hover:text-teal-300"
          >
            <IconBrandGithub size={14} /> View all on GitHub
            <IconArrowUpRight size={13} />
          </a>
        </div>
        <ul className="grid gap-3 sm:grid-cols-2">
          {GITHUB_REPOS.map((repo) => (
            <li
              key={repo.name}
              className="flex h-full flex-col rounded-lg border border-slate-800 p-4 transition-colors hover:border-teal-300/40 hover:bg-slate-800/40"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="flex min-w-0 items-center gap-2">
                  {repo.private ? (
                    <IconLock size={15} className="shrink-0 text-slate-500" aria-hidden="true" />
                  ) : (
                    <IconBrandGithub size={15} className="shrink-0 text-slate-500" aria-hidden="true" />
                  )}
                  <span className="truncate text-sm font-medium text-slate-200">{repo.name}</span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide ${
                    repo.private ? "bg-slate-700/40 text-slate-400" : "bg-teal-400/10 text-teal-300"
                  }`}
                >
                  {repo.private ? "Private" : "Public"}
                </span>
              </div>
              <p className="mt-2 flex-1 text-sm leading-normal text-slate-400">{repo.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
                <span className="text-slate-500">
                  {repo.language} · {repo.year}
                </span>
                {repo.liveUrl && (
                  <a href={repo.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-teal-300 hover:underline">
                    <IconWorld size={13} /> Live demo
                  </a>
                )}
                {repo.private ? (
                  <a href={requestAccess(repo.name)} className="inline-flex items-center gap-1 font-medium text-slate-400 hover:text-teal-300">
                    <IconLock size={13} /> Request access
                  </a>
                ) : (
                  <a href={repo.repoUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-medium text-slate-400 hover:text-teal-300">
                    <IconBrandGithub size={13} /> Source
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <h3 className="mb-4 mt-14 text-xs font-semibold uppercase tracking-widest text-slate-500">
          Client Work · {CLIENT_SITES.length}+ Live Sites
        </h3>
        <ul className="divide-y divide-slate-800/70 overflow-hidden rounded-lg border border-slate-800">
          {CLIENT_SITES.map((site) => (
            <li key={site.url}>
              <a
                href={site.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-slate-800/40"
              >
                <span className="min-w-0 truncate text-sm font-medium text-slate-300 transition-colors group-hover:text-teal-300">
                  {site.name}
                </span>
                <span className="flex shrink-0 items-center gap-3">
                  <span className="hidden text-xs text-slate-500 sm:inline">
                    {site.platform}
                  </span>
                  <IconArrowUpRight
                    size={15}
                    className="text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300 motion-reduce:transition-none"
                  />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
