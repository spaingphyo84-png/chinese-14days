import { ShieldCheck } from "lucide-react";
import { useLocale } from "../../context/LocaleContext";
import { APP_VERSION } from "../../lib/constants";

export function Footer() {
  const { dict, t } = useLocale();
  return (
    <footer className="mt-16 border-t border-line py-8">
      <div className="mx-auto max-w-content px-4 sm:px-6">
        <div className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            {dict.settings.dataNote}
          </p>
          <p>{t(dict.settings.version, { version: APP_VERSION })}</p>
        </div>
        <p className="mt-4 text-center text-xs text-muted">
          {dict.common.createdBy}
        </p>
      </div>
    </footer>
  );
}
