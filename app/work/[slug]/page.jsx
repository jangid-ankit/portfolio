export const dynamic = 'force-dynamic'

import { getProject } from '../../../lib/notion';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import styles from './article.module.css';
import { Text, renderBlocks } from '../../../components/RenderNotion';
import { cache } from 'react';
import { pageMetadata } from '../../../lib/seo';
import { portfolio } from '../../../lib/portfolio';

const dateFormat = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

function BackToWork() {
  return (
    <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-blue-700 hover:underline focus-visible:outline-blue-700">
      <span aria-hidden="true">←</span> Back to work
    </Link>
  );
}

function ProjectUnavailable() {
  return (
    <main className="px-6 py-16 text-center">
      <h1 className="text-xl font-semibold">Project temporarily unavailable</h1>
      <p className="my-4">Please try again later.</p>
      <BackToWork />
    </main>
  );
}

// Metadata and page rendering must see the same Notion result, including failures.
const loadProject = cache(async (slug) => {
  if (!getProject) return undefined;
  try {
    return await getProject(slug);
  } catch (error) {
    console.error('Failed to load project from Notion', error.code || error.name);
    return undefined;
  }
});

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (!project) {
    return {
      title: project === null ? 'Project not found' : 'Project temporarily unavailable',
      robots: { index: false },
    };
  }
  const title = project.title.map(part => part.plain_text).join('');
  const entry = portfolio.find(item => item.slug === slug);
  const description = entry?.description || `${title}, an engineering project by Ankit Jangid.`;
  return pageMetadata(`${title} | Ankit Jangid`, description, slug, project.updated);
}

export default async function Project({ params }) {
  const { slug } = await params;
  const project = await loadProject(slug);
  if (project === undefined) return <ProjectUnavailable />;
  if (!project) notFound();

  const { title, executed, updated, blocks } = project;

  return (
    <>
      <main className="mx-auto max-w-3xl px-6 pt-5 pb-12 sm:px-12 sm:pt-10">
        <BackToWork />
        <article className="mt-6 sm:mt-10">
          <header className="mb-8 border-b border-neutral-200 pb-6">
            <h1 className="text-[2rem] leading-[1.12] font-bold tracking-[-0.045em] text-balance wrap-anywhere text-neutral-900 sm:text-5xl">
              <Text text={title} />
            </h1>
            {executed && (
              <time dateTime={executed} className="mt-4 block text-sm text-neutral-600">
                {dateFormat.format(new Date(executed))}
              </time>
            )}
          </header>
          <div className={styles.prose}>{renderBlocks(blocks)}</div>
          <footer className="mt-12 flex flex-wrap items-center justify-between gap-x-6 border-t border-neutral-200 pt-4 text-sm text-neutral-600">
            <BackToWork />
            {updated && (
              <span>
                Updated <time dateTime={updated}>{dateFormat.format(new Date(updated))}</time>
              </span>
            )}
          </footer>
        </article>
      </main>
      <footer className="py-5 text-center text-[0.8125rem] text-neutral-600">
        © {new Date().getFullYear()} Ankit Jangid. All rights reserved.
      </footer>
    </>
  );
}
