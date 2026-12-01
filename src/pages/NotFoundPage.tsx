import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";

export function NotFoundPage() {
  const { dict } = useLocale();
  return (
    <div className="card mx-auto max-w-md p-8 text-center">
      <p className="font-zh text-6xl font-bold text-primary/20" aria-hidden="true">
        迷路
      </p>
      <h1 className="mt-3 text-2xl font-extrabold">{dict.notFound.title}</h1>
      <p className="mt-2 text-sm text-muted">{dict.notFound.body}</p>
      <Link
        to="/"
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-fg hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        {dict.notFound.back}
      </Link>
    </div>
  );
}
