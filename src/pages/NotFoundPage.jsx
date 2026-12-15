import { Link, useLocation } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const pathname = useLocation().pathname;

  return (
    <section
      className="flex min-h-[65vh]
                        flex-col items-center
                        justify-center text-center"
    >
      <p
        className="text-8xl font-extrabold
                    tracking-tight text-slate-600"
      >
        404
      </p>
      <h2 className="mt-4 text-3xl font-bold">Page not found</h2>
      <p
        className="mt-3 max-w-md text-sm
                    leading-relaxed text-slate-500"
      >
        The page you are looking for does not exist.
      </p>
      <p
        className="mt-4 max-w-full break-all
                    rounded-lg bg-slate-100 px-4 py-2
                    font-mono text-xs text-slate-500"
      >
        Requested URL: {pathname}
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft size={17} />
        Back to home
      </Link>
    </section>
  );
}
