import { useEffect, useMemo, useRef, useState } from "react";
import { Award, Download, Loader2, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { useLocale } from "../context/LocaleContext";
import { useProgress } from "../context/ProgressContext";
import { ProgressBar } from "../components/common/ProgressBar";
import {
  certificateFilename,
  formatIssueDate,
  generateCertificateId,
  isCertificateUnlocked,
} from "../lib/certificate";
import { drawCertificate, downloadCanvasPng } from "../lib/certificateCanvas";
import { TOTAL_DAYS } from "../lib/constants";

export function CertificatePage() {
  const { dict, locale, t } = useLocale();
  const { progress, issueCertificate, setLearnerName } = useProgress();
  const [name, setName] = useState(
    progress.certificate.learnerName ?? "",
  );
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const unlocked = isCertificateUnlocked(progress.completedDays);
  const completed = progress.completedDays.length;
  const certificateId = useMemo(
    () => progress.certificate.certificateId ?? generateCertificateId(),
    [progress.certificate.certificateId],
  );
  const date = useMemo(
    () =>
      progress.certificate.issuedAt
        ? formatIssueDate(new Date(progress.certificate.issuedAt))
        : formatIssueDate(),
    [progress.certificate.issuedAt],
  );

  const displayName = name.trim() || dict.certificate.namePlaceholder;

  useEffect(() => {
    if (!unlocked) return;
    let cancelled = false;
    const render = () => {
      if (cancelled || !canvasRef.current) return;
      drawCertificate(canvasRef.current, {
        name: displayName,
        date,
        certificateId,
      });
    };
    if (document.fonts?.ready) {
      document.fonts.ready.then(render).catch(render);
    } else {
      render();
    }
    return () => {
      cancelled = true;
    };
  }, [unlocked, displayName, date, certificateId]);

  if (!unlocked) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="text-center">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-2 text-muted">
            <Lock className="h-8 w-8" aria-hidden="true" />
          </span>
          <h1 className="mt-4 text-2xl font-extrabold">{dict.certificate.locked}</h1>
          <p className="mx-auto mt-2 max-w-md text-muted">
            {t(dict.certificate.lockedBody, { done: completed })}
          </p>
        </div>

        <div className="card p-6">
          <div className="flex items-center justify-between text-sm font-medium">
            <span>{t(dict.home.overallProgress, { done: completed })}</span>
            <span>{Math.round((completed / TOTAL_DAYS) * 100)}%</span>
          </div>
          <ProgressBar className="mt-3" value={completed} max={TOTAL_DAYS} />
          <div className="mt-6 flex justify-center">
            <Link
              to={completed > 0 ? `/day/${completed + 1}` : "/day/1"}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 font-semibold text-primary-fg hover:opacity-90"
            >
              <Award className="h-5 w-5" aria-hidden="true" />
              {completed > 0
                ? t(dict.home.continue, { day: Math.min(completed + 1, TOTAL_DAYS) })
                : dict.home.startDay1}
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const handleDownload = async () => {
    if (!name.trim()) {
      setError(dict.certificate.nameRequired);
      return;
    }
    setError(null);
    setDownloading(true);
    try {
      setLearnerName(name.trim());
      issueCertificate(name.trim(), certificateId);
      if (document.fonts?.ready) await document.fonts.ready;
      if (!canvasRef.current) throw new Error("Canvas missing");
      drawCertificate(canvasRef.current, {
        name: name.trim(),
        date,
        certificateId,
      });
      await downloadCanvasPng(
        canvasRef.current,
        certificateFilename(name.trim()),
      );
    } catch (err) {
      console.error(err);
      setError(dict.certificate.downloadError);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="pill mb-3 border-success/40 bg-success/10 text-success">
          <Award className="h-3.5 w-3.5" aria-hidden="true" />
          {dict.certificate.unlockedTitle}
        </span>
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          {dict.certificate.title}
        </h1>
        <p className="mt-1 max-w-2xl text-muted">{dict.certificate.unlockedBody}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[360px_minmax(0,1fr)]">
        <div className="card h-fit space-y-4 p-5">
          <div>
            <label htmlFor="learner-name" className="label block">
              {dict.certificate.nameLabel}
            </label>
            <input
              id="learner-name"
              type="text"
              value={name}
              maxLength={40}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
              placeholder={dict.certificate.namePlaceholder}
              className="mt-1.5 h-11 w-full rounded-xl border border-line bg-bg px-3 text-ink outline-none transition focus:border-primary"
              lang={locale === "my" ? "my" : "en"}
            />
            {error && (
              <p className="mt-1.5 text-sm text-danger" role="alert">
                {error}
              </p>
            )}
          </div>

          <dl className="space-y-1.5 text-sm text-muted">
            <div className="flex justify-between gap-3">
              <dt>{dict.certificate.id}</dt>
              <dd className="font-mono text-ink">{certificateId}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt>{locale === "my" ? "ထုတ်ပေးသည့်ရက်" : "Issued"}</dt>
              <dd className="text-ink">{date}</dd>
            </div>
          </dl>

          <button
            type="button"
            onClick={handleDownload}
            disabled={downloading}
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-fg transition hover:opacity-90 disabled:cursor-wait disabled:opacity-70"
          >
            {downloading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Download className="h-4 w-4" aria-hidden="true" />
            )}
            {dict.certificate.download}
          </button>
          <p className="text-xs text-muted">{dict.settings.dataNote}</p>
        </div>

        <div className="card overflow-hidden p-2 sm:p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="label">{dict.certificate.preview}</span>
            <span className="pill">{certificateId}</span>
          </div>
          <div className="overflow-hidden rounded-xl border border-line certificate-surface">
            <canvas
              ref={canvasRef}
              className="block h-auto w-full"
              aria-label={dict.certificate.title}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
