import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { coursework, education, profile, skillGroups } from "@/data/profile";
import { publicPath, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ganesh Chincholkar is a backend and applied AI engineer in Pune. He has worked at Citi, xAI, Siemens Industry Software, and Inkoop.",
  ...(siteUrl ? { alternates: { canonical: "/about" } } : {}),
};

export default function AboutPage() {
  return (
    <article className="section">
      <div className="page-wrap">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <div>
            <p className="eyebrow">About</p>
            <h1 className="page-title mt-3 max-w-[16ch] text-balance text-text">
              I like software that stays understandable when it fails.
            </h1>
            <div className="mt-6 max-w-xl space-y-4 text-[15px] leading-7 text-secondary sm:text-base sm:leading-7">
              <p>
                Most of my work is the server side of a product: microservices,
                REST APIs, and the data they have to keep straight. Lately it
                has also been applied AI: LLM-powered tools that take hours of
                manual work down to minutes.
              </p>
              <p>
                Since January 2021 that has meant a data visualization product
                at Inkoop, four years of full-stack product work at Siemens,
                Java microservices and an LLM agent at Citi, and evaluating
                AI-generated code at xAI. Public repositories are where a design
                can be read without a company boundary.
              </p>
            </div>
            <div className="mt-7">
              <Button href="/experience" variant="secondary" icon="arrow">
                Read the experience
              </Button>
            </div>
          </div>
          <figure>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
              <Image
                src={publicPath("/images/workspace.jpg")}
                alt="A wooden desk by a window, with a laptop, notebook, cup, and plant."
                fill
                sizes="(min-width: 1024px) 460px, 100vw"
                className="object-cover object-[68%_45%]"
              />
            </div>
            <figcaption className="mt-3 text-sm text-secondary">{profile.location}</figcaption>
          </figure>
        </div>

        <section className="mt-20 max-w-3xl lg:mt-28">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
            How I work
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-secondary">
            <p>
              At Citi I started an LLM-powered agent for incident
              investigation, because engineers spent 2–3 hours digging through
              logs, job history, and releases after every batch failure. I led
              it through UAT, where it produced a report in about 10 minutes
              and found the correct root cause in 7 of 10 test failures. I also
              owned the email notification microservice end to end: failed
              sends from Kafka events had to be retried and reprocessed, or the
              message never reached the user.
            </p>
            <p>
              At Siemens I built an LLM-based service plan generator: the model
              proposes candidate plans from product data, and users pick one
              and refine it, which halved the time they spent. The 3D viewer and
              the PLMX file service had to agree
              on what a file was and how fast it could be shown. A cache file
              server sat beside that, because large uploads are not the same
              traffic as a page of metadata. Docker and the Linux pipelines
              were how those services actually shipped.
            </p>
            <p>
              The public projects follow the same habit. The incident
              investigation platform only reads and reports, and every claim in
              its report cites evidence. The workflow engine keeps PostgreSQL as
              the record of a saga and uses Kafka only when a worker has to take
              the next step.
            </p>
          </div>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
            Career
          </h2>
          <div className="mt-4 space-y-4 text-base leading-7 text-secondary">
            <p>
              I was a Java fullstack developer at Citi from June 2025 to
              October 2026. From January to October 2026 I also worked with xAI
              as an independent contractor, evaluating AI-generated code. Before
              that I was a software engineer at Siemens Industry Software from
              July 2021 to June 2025, and a fullstack intern at Inkoop from
              January to June 2021.
            </p>
            <p>
              {education.credential} at {education.school}, {education.period},
              in {profile.location}. Coursework included{" "}
              {coursework.slice(0, -1).join(", ")}, and {coursework.at(-1)}.
            </p>
          </div>
          <Link
            href="/experience"
            className="mt-5 inline-flex h-11 items-center text-sm font-medium text-accent"
          >
            Read the experience
          </Link>
        </section>

        <section className="mt-16">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
            Technical skills
          </h2>
          <ul className="mt-8 grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <li key={group.title} className="border-t border-border pt-4">
                <h3 className="text-base font-semibold tracking-[-0.01em] text-text">
                  {group.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="text-sm leading-6 text-secondary after:ml-3 after:text-border after:content-['·'] last:after:content-none"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-[-0.03em] text-text">
            Learning in public
          </h2>
          <p className="mt-4 text-base leading-7 text-secondary">
            The repositories are the record: an AI incident investigation
            platform, a distributed workflow engine, and a deployment pipeline.
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            <li>
              <Link href="/projects" className="inline-flex h-11 items-center font-medium text-accent">
                Projects
              </Link>
            </li>
            <li>
              <a
                href={profile.github}
                className="inline-flex h-11 items-center font-medium text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                className="inline-flex h-11 items-center font-medium text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.x}
                className="inline-flex h-11 items-center font-medium text-accent"
                target="_blank"
                rel="noopener noreferrer"
              >
                X
              </a>
            </li>
          </ul>
        </section>
      </div>
    </article>
  );
}
