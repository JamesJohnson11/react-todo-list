import { Link, useLocation } from "react-router";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  const pathname = useLocation().pathname;

  return (
    <section
      className="flex min-h-[65vh] flex-col
                 items-center justify-center
                 text-center"
    >
      <p
        className="text-8xl font-extrabold
                   tracking-tight text-primary-700"
      >
        404
      </p>
      <h1 className="page-title mt-4">Page not found</h1>
      <p
        className="mt-3 max-w-md text-sm
                   leading-relaxed text-slate-600"
      >
        The page you are looking for does not exist.
      </p>
      <p
        className="mt-4 max-w-full break-all
                   rounded-lg bg-slate-200
                   px-4 py-2 font-mono
                   text-xs text-slate-700"
      >
        Requested URL: {pathname}
      </p>
      <Link to="/" className="btn-primary mt-8">
        <ArrowLeft size={17} aria-hidden="true" />
        Back to home
      </Link>
    </section>
  );
}
