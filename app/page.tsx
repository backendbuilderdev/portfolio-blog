import Link from 'next/link'
import { getBlogPosts } from 'app/blog/utils'
import {
  site,
  author,
  social,
  experience,
  projects,
  skills,
  education,
} from 'app/site-config'

export default function Page() {
  const posts = getBlogPosts().sort((a, b) => {
    const d1 = new Date(a.metadata.publishedAt)
    const d2 = new Date(b.metadata.publishedAt)
    return d2.getTime() - d1.getTime()
  })

  return (
    <section>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tighter">
          {site.name}
        </h1>
        <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
          {author.tagline}
        </p>
      </div>

      <p className="mb-6 text-neutral-700 dark:text-neutral-300 leading-relaxed">
        {author.intro}
      </p>
      <p className="mb-12 text-neutral-700 dark:text-neutral-300 leading-relaxed">
        {author.lifeWork}
      </p>

      <div className="mb-12">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">
          Experience
        </h2>
        <div className="space-y-8">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`}>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <h3 className="font-medium text-neutral-900 dark:text-neutral-100">
                  {job.role} ·{' '}
                  <span className="text-neutral-700 dark:text-neutral-300">
                    {job.company}
                  </span>
                </h3>
                <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                  {job.period}
                </span>
              </div>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 mb-2">
                {job.location}
              </p>
              <ul className="space-y-1.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {job.highlights.map((item, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-neutral-400 dark:text-neutral-500">
                      -
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="mb-6 text-lg font-semibold tracking-tight">
          Selected Projects
        </h2>
        <div className="space-y-5">
          {projects.map((project) => (
            <div key={project.name}>
              <h3 className="font-medium text-neutral-900 dark:text-neutral-100 text-sm">
                {project.name}
              </h3>
              <p className="mt-1 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-12">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">
          Technical Skills
        </h2>
        <dl className="space-y-2.5 text-sm">
          {skills.map((group) => (
            <div key={group.category}>
              <dt className="inline font-medium text-neutral-900 dark:text-neutral-100">
                {group.category}:{' '}
              </dt>
              <dd className="inline text-neutral-700 dark:text-neutral-300">
                {group.items}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="mb-12">
        <h2 className="mb-4 text-lg font-semibold tracking-tight">
          Education
        </h2>
        <div className="space-y-3 text-sm">
          {education.map((edu) => (
            <div
              key={`${edu.institution}-${edu.period}`}
              className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5"
            >
              <div>
                <span className="font-medium text-neutral-900 dark:text-neutral-100">
                  {edu.institution}
                </span>
                <p className="text-neutral-700 dark:text-neutral-300">
                  {edu.degree}
                </p>
              </div>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums shrink-0">
                {edu.period}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-10">
        <p className="mb-3 text-neutral-700 dark:text-neutral-300">
          Some of my favorite writing includes:
        </p>
        <ul className="list-none space-y-1 text-neutral-700 dark:text-neutral-300">
          {posts.map((post) => (
            <li key={post.slug} className="flex gap-2">
              <span className="text-neutral-400 dark:text-neutral-500">-</span>
              <Link
                href={`/blog/${post.slug}`}
                className="text-neutral-900 dark:text-neutral-100 hover:underline"
              >
                {post.metadata.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
        You can{' '}
        <Link href="/blog" className="underline hover:no-underline">
          read my writing
        </Link>{' '}
        or{' '}
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:no-underline"
        >
          code
        </a>
        , or{' '}
        <a
          href={social.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:no-underline"
        >
          follow me online
        </a>
        . I also write on{' '}
        <Link
          href="/blog#writing-elsewhere"
          className="underline hover:no-underline"
        >
          Medium and LinkedIn
        </Link>
        .{' '}
        {author.email ? (
          <>
            <a
              href={`mailto:${author.email}`}
              className="underline hover:no-underline"
            >
              Reach out
            </a>{' '}
            if you&apos;re building something or want to geek out over distributed systems and APIs.
          </>
        ) : (
          <>
            Reach out if you&apos;re building something or want to geek out over
            APIs and systems.
          </>
        )}
      </p>
    </section>
  )
}
