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
          className="mb-3 text-xs font-semibold uppercase
                      tracking-widest text-slate-700"
        >
          About this project
        </p>

        <h2
          className="text-4xl font-bold tracking-tight
                       text-slate-900 sm:text-5xl"
        >
          More organization.
          <br />
          More productivity.
        </h2>

        <p className="mt-5 leading-relaxed text-slate-500">
          Barry's Todo List has a component based frontend architecture with
          centralized authentication, reducer patterns for state management,
          client-side routing, and REST API integration. It is an intuitive
          productivity application built as part of Code the Dream's React
          coursework.
        </p>
      </div>

      <div>
        <h3 className="section-title mb-4">Application features</h3>

        <div
          className="grid grid-cols-1 gap-4
                        sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="card transition-shadow hover:shadow-md">
              <div
                className="mb-4 w-fit rounded-xl
                              bg-slate-50 p-3
                              text-slate-700"
              >
                <Icon size={24} />
              </div>

              <h4 className="font-semibold">{title}</h4>

              <p
                className="mt-2 text-sm leading-relaxed
                            text-slate-500"
              >
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <h3 className="section-title mb-4">
          Built with the following technologies:
        </h3>

        <div className="flex flex-wrap gap-2">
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
          ].map((technology) => (
            <span
              key={technology}
              className="rounded-lg bg-slate-100
                           px-3 py-2 text-sm font-medium
                           text-slate-600"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
