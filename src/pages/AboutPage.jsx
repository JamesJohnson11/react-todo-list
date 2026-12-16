import {
  ListPlus,
  CircleCheck,
  ListFilter,
  ArrowDownUp,
  Pencil,
  Search,
} from "lucide-react";

const features = [
  {
    icon: ListPlus,
    title: "Task management",
    description: "Create todos and organize your daily work.",
  },
  {
    icon: CircleCheck,
    title: "Progress tracking",
    description: "Mark todos complete and monitor your productivity.",
  },
  {
    icon: ListFilter,
    title: "Todo filtering",
    description: "View all, active, or completed todos.",
  },
  {
    icon: ArrowDownUp,
    title: "Flexible sorting",
    description: "Sort by todo title or creation date.",
  },
  {
    icon: Pencil,
    title: "Todo editing",
    description: "Update existing todos as needed.",
  },
  {
    icon: Search,
    title: "Todo search",
    description: "Quickly find the todo you're looking for.",
  },
];

function AboutPage() {
  return (
    <section className="space-y-10">
      <div className="max-w-2xl py-6">
        <p
          className="mb-3 text-xs font-semibold
                     uppercase tracking-widest
                     text-primary-700"
        >
          About this project
        </p>

        <h1
          className="text-4xl font-bold
                     tracking-tight text-slate-900
                     sm:text-5xl"
        >
          More organization.
          <br />
          More productivity.
        </h1>

        <p
          className="mt-5 leading-relaxed
                     text-slate-600"
        >
          Barry's Todo List has a component based frontend architecture with
          centralized authentication, reducer patterns for state management,
          client-side routing, and REST API integration. It is an intuitive
          productivity application built as part of Code the Dream's React
          coursework.
        </p>
      </div>

      <div>
        <h2 className="section-title mb-4">Application features</h2>

        <div
          className="grid grid-cols-1 gap-4
                     sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="card transition-shadow
                           hover:shadow-md"
            >
              <div
                className="mb-4 w-fit rounded-xl
                             bg-primary-50 p-3
                             text-primary-700"
              >
                <Icon size={24} aria-hidden="true" />
              </div>

              <h3 className="font-semibold text-slate-900">{title}</h3>

              <p
                className="mt-2 text-sm leading-relaxed
                             text-slate-600"
              >
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="card">
        <h2 className="section-title mb-4">
          Built with the following technologies:
        </h2>

        <ul className="flex flex-wrap gap-2">
          {[
            "JavaScript",
            "React",
            "React Router",
            "React Hooks",
            "Context API",
            "Vite",
            "Tailwind CSS",
            "Lucide",
            "ESLint",
            "DOMPurify",
            "Zod",
          ].map((technology) => (
            <li
              key={technology}
              className="rounded-lg bg-slate-100
                         px-3 py-2 text-sm font-medium
                         text-slate-700"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default AboutPage;
