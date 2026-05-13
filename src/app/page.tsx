// src/app/page.tsx
import {
  basics,
  experience,
  education,
  skills,
  activities,
  projects,
} from "@/data/profile";
import ContactForm from "@/components/ContactForm";

export default function HomePage() {
  return (
    <div className="relative">
      {/* Hero */}
      <section
        id="about"
        className="relative overflow-hidden border-b border-slate-800/60 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900"
      >
        <div className="pointer-events-none absolute -left-32 -top-40 h-80 w-80 rounded-full bg-brand-500/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 top-40 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-16 md:flex-row md:items-center">
          <div className="relative z-10 flex-1 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-brand-200/80">
              Data • Research • Education
            </p>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-50 md:text-5xl">
              {basics.name}
            </h1>
            <p className="max-w-xl text-sm text-slate-300 md:text-base">
              {basics.tagline}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-200">
              <a
                href={`mailto:${basics.email}`}
                className="rounded-full bg-brand-500 px-4 py-2 font-medium shadow-glass hover:bg-brand-600"
              >
                Contact me
              </a>
              <a
                href="#projects"
                className="rounded-full border border-slate-600 px-4 py-2 hover:border-brand-400"
              >
                View projects
              </a>
              <a
                href={basics.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-slate-600 px-4 py-2 hover:border-brand-400"
              >
                LinkedIn
              </a>
            </div>
            <div className="grid max-w-xl grid-cols-2 gap-4 text-xs text-slate-300">
              <div>
                <p className="font-semibold text-slate-200">Location</p>
                <p>{basics.location}</p>
              </div>
              <div>
                <p className="font-semibold text-slate-200">Focus Areas</p>
                <p>Analytics, Research, Youth Development</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 flex-1">
            <div className="mx-auto max-w-sm rounded-3xl border border-slate-800 bg-slate-900/60 p-5 shadow-glass">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">
                Snapshot
              </p>
              <ul className="mt-3 space-y-2 text-xs text-slate-200">
                <li>• Research Assistant at UENR</li>
                <li>• MSc Business & Data Analytics (KNUST)</li>
                <li>• Hackathon winner – Ghana Data Science Summit 2023</li>
                <li>• Mentor at Google Research programs</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section
        id="experience"
        className="border-b border-slate-800/60 bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold text-slate-50">Experience</h2>
          <p className="mt-1 text-sm text-slate-400">
            Professional roles spanning research, project management, and
            leadership.
          </p>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {experience.map((job) => (
              <article
                key={job.role + job.org}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm hover:border-brand-400/70"
              >
                <p className="text-xs text-brand-200">{job.period}</p>
                <h3 className="mt-1 text-sm font-semibold text-slate-100">
                  {job.role}
                </h3>
                <p className="text-xs text-slate-400">
                  {job.org} · {job.location}
                </p>
                <ul className="mt-3 space-y-1 text-xs text-slate-300">
                  {job.bullets.map((b) => (
                    <li key={b}>• {b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="bg-slate-950 border-b border-slate-800">
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold text-slate-50">Education</h2>
          <p className="mt-1 text-sm text-slate-400">
            Strong foundations in actuarial science, business analytics, and
            education.
          </p>
          <div className="mt-6 space-y-4">
            {education.map((edu) => (
              <div
                key={edu.degree + edu.school}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4 text-sm"
              >
                <div className="flex flex-col justify-between gap-2 md:flex-row">
                  <div>
                    <h3 className="font-semibold text-slate-100">
                      {edu.degree}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {edu.school} · {edu.location}
                    </p>
                  </div>
                  <p className="text-xs text-brand-200">{edu.period}</p>
                </div>
                <p className="mt-2 text-xs text-slate-300">{edu.highlight}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Projects */}
      <section
        id="skills"
        className="border-b border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="md:col-span-1">
              <h2 className="text-xl font-semibold text-slate-50">Skills</h2>
              <p className="mt-1 text-sm text-slate-400">
                Tools and capabilities across data, research, and delivery.
              </p>
              <div className="mt-4 space-y-3 text-xs">
                <div>
                  <h3 className="font-semibold text-slate-200">
                    Technical skills
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {skills.technical.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="mt-3 font-semibold text-slate-200">
                    Professional skills
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {skills.professional.map((s) => (
                      <span
                        key={s}
                        className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Projects */}
            <div id="projects" className="md:col-span-2">
              <h2 className="text-xl font-semibold text-slate-50">
                Highlighted work
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Selected projects and research that show your interests.
              </p>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {projects.map((p) => (
                  <article
                    key={p.title}
                    className="group rounded-2xl border border-slate-800 bg-slate-900/70 p-4 text-xs hover:border-brand-400/80 hover:shadow-glass"
                  >
                    <p className="text-[10px] uppercase tracking-[0.2em] text-brand-200">
                      {p.type}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-slate-100">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-slate-300">{p.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {p.stack.map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-slate-800 px-2 py-1 text-[10px] text-slate-200"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    {p.link && (
                      <a
                        href={p.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-block text-[11px] text-brand-300 hover:text-brand-200"
                      >
                        View project →
                      </a>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Activities */}
      <section
        id="activities"
        className="border-b border-slate-800 bg-slate-950"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold text-slate-50">
            Activities & interests
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3 text-xs">
            <div>
              <h3 className="font-semibold text-slate-200">Conferences</h3>
              <ul className="mt-2 space-y-1 text-slate-300">
                {activities.conferences.map((c) => (
                  <li key={c}>• {c}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Mentorship</h3>
              <ul className="mt-2 space-y-1 text-slate-300">
                {activities.mentorship.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-200">Interests</h3>
              <ul className="mt-2 space-y-1 text-slate-300">
                {activities.interests.map((i) => (
                  <li key={i}>• {i}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section
        id="contact"
        className="bg-gradient-to-b from-slate-950 to-slate-900"
      >
        <div className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="text-xl font-semibold text-slate-50">Contact</h2>
          <p className="mt-1 text-sm text-slate-400">
            Ready to collaborate on research, data, or youth-focused projects.
          </p>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="text-xs text-slate-300">
              <p>Email: {basics.email}</p>
              <p>Phone: {basics.phone}</p>
              <p>Location: {basics.location}</p>
              <p className="mt-3">
                Prefer email for speaking, research collaborations, or
                mentorship requests.
              </p>
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}