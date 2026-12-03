import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ClipboardCheck, ArrowRight, Printer } from "lucide-react";
import {
  analyze,
  riskLevel,
} from "../../features/assessment/assessmentService";
import {
  getAssessmentHistory,
  getAssessmentDetail,
  printAssessmentPdf,
} from "../../features/assessment/assessmentApiService";
import { getUrlCheckHistory } from "../../services/urlCheckService";

export default function HistoryPage() {
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [assessments, setAssessments] = useState([]);
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [pdfError, setPdfError] = useState("");
  const [printingId, setPrintingId] = useState(null);
  useEffect(() => {
    let active = true;
    Promise.all([getAssessmentHistory(), getUrlCheckHistory()])
      .then(async ([history, urlHistory]) => {
        const details = await Promise.all(
          history.map((item) => getAssessmentDetail(item.id)),
        );
        if (active) {
          setAssessments(
            details.map((detail) => ({
              raw: {
                ...detail,
                ts: new Date(
                  detail.completed_at || detail.created_at,
                ).getTime(),
              },
              analysis: analyze(detail),
            })),
          );
          setLinks(
            urlHistory.map((item) => ({
              id: item.id,
              ts: new Date(item.checked_at || item.created_at).getTime(),
              url: item.normalized_url || item.url,
              result:
                item.status === "FAILED"
                  ? "FAILED"
                  : item.risk_level || item.status,
            })),
          );
        }
      })
      .catch((error) => {
        if (active) setLoadError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);
  const filtered = assessments.filter(
    ({ analysis }) => filter === "all" || riskLevel(analysis.score) === filter,
  );
  const size = 5;
  const pages = Math.max(1, Math.ceil(filtered.length / size));
  const current = Math.min(page, pages);
  const rows = filtered.slice((current - 1) * size, current * size);
  const date = (timestamp) =>
    new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(timestamp);
  const color = (score) =>
    riskLevel(score) === "ok"
      ? "#2F8F5B"
      : riskLevel(score) === "mid"
        ? "#D9922B"
        : "#C94A4A";
  const printPdf = async (id) => {
    setPrintingId(id);
    setPdfError("");
    try {
      await printAssessmentPdf(id);
    } catch (error) {
      setPdfError(error.message);
    } finally {
      setPrintingId(null);
    }
  };
  if (loading)
    return (
      <div className="py-12 text-center text-secondary">Loading history...</div>
    );
  if (loadError)
    return (
      <p role="alert" className="py-12 text-center text-error">
        {loadError}
      </p>
    );
  const highest = assessments.length
    ? assessments.reduce((best, item) =>
        item.analysis.score > best.analysis.score ? item : best,
      )
    : null;
  const latest = assessments[0];
  const previous = assessments[1];
  const delta = previous
    ? Math.round((latest.analysis.score - previous.analysis.score) * 10) / 10
    : null;
  return (
    <div className="py-8 pb-16">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-primary">
          Activity & Evaluation History
        </h1>
        <p className="text-secondary mt-1">
          Track your assessment history and link-check log over time.
        </p>
      </header>
      {assessments.length > 0 ? (
        <>
          {pdfError && <p role="alert" className="mb-4 text-sm text-error">{pdfError}</p>}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {[
              [
                "Total Assessments",
                assessments.length,
                `Latest: ${date(latest.raw.ts)}`,
              ],
              [
                "Highest Score",
                `${highest.analysis.score}%`,
                "Across all assessments",
              ],
              [
                "Score Change",
                delta == null ? "—" : `${delta >= 0 ? "+" : ""}${delta} pts`,
                delta == null
                  ? "Take another assessment"
                  : "Compared to previous assessment",
              ],
            ].map(([label, big, sub]) => (
              <div key={label} className="bg-white rounded-xl p-6 shadow-sm">
                <div className="text-xs font-bold text-secondary">{label}</div>
                <div className="text-3xl font-bold text-primary mt-4">
                  {big}
                </div>
                <div className="text-sm text-secondary mt-1">{sub}</div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm mb-6 flex gap-3">
            <select
              value={filter}
              onChange={(e) => {
                setFilter(e.target.value);
                setPage(1);
              }}
              className="px-3 py-2 rounded-lg bg-surface-container-low text-primary"
            >
              <option value="all">Risk Level: All</option>
              <option value="ok">Low Risk</option>
              <option value="mid">Medium Risk</option>
              <option value="bad">High Risk</option>
            </select>
          </div>
          <div className="bg-white rounded-xl shadow-sm overflow-x-auto mb-10">
            <table className="w-full text-left min-w-[850px]">
              <thead className="bg-surface-container-low text-xs text-secondary">
                <tr>
                  <th className="p-4">Date</th>
                  <th className="p-4">Score</th>
                  <th className="p-4">Risk Level</th>
                  <th className="p-4">Weakest Category</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container">
                {rows.map(({ raw, analysis }) => (
                  <tr key={raw.id} className="text-sm">
                    <td className="p-4">
                      <div className="font-semibold text-primary">
                        {date(raw.ts)}
                      </div>
                      <div className="text-xs text-secondary">{raw.id}</div>
                    </td>
                    <td className="p-4 font-semibold text-primary">
                      {analysis.score}%
                    </td>
                    <td
                      className="p-4"
                      style={{ color: color(analysis.score) }}
                    >
                      {analysis.risk} Risk
                    </td>
                    <td className="p-4 text-secondary">
                      {analysis.weak[0]?.name || "—"}
                    </td>
                    <td className="p-4 text-right">
                      <Link
                        to={`/history/${raw.id}`}
                        className="inline-flex items-center gap-1 text-primary font-semibold"
                      >
                        View Details <ArrowRight size={14} />
                      </Link>
                      <button
                        type="button"
                        disabled={printingId === raw.id}
                        onClick={() => printPdf(raw.id)}
                        className="ml-4 inline-flex items-center gap-1 text-primary font-semibold disabled:opacity-50"
                      >
                        <Printer size={14} />
                        {printingId === raw.id ? "Preparing..." : "Print PDF"}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="flex justify-between items-center p-4 text-sm text-secondary">
              <span>{filtered.length} assessments</span>
              <div className="flex gap-2">
                <button
                  disabled={current <= 1}
                  onClick={() => setPage(current - 1)}
                  className="px-3 py-1.5 rounded bg-surface-container disabled:opacity-40"
                >
                  Previous
                </button>
                <span className="px-3 py-1.5 rounded bg-primary text-white">
                  {current}
                </span>
                <button
                  disabled={current >= pages}
                  onClick={() => setPage(current + 1)}
                  className="px-3 py-1.5 rounded bg-surface-container disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </>
      ) : (
        <div className="mb-10 bg-white p-10 rounded-xl text-center">
          <ClipboardCheck className="mx-auto text-primary" />
          <h2 className="mt-3 font-semibold text-primary">
            No assessments yet
          </h2>
          <Link
            to="/assessment?new=1"
            className="inline-block mt-5 px-5 py-2.5 rounded-lg bg-primary text-white"
          >
            Start Assessment
          </Link>
        </div>
      )}
      <section>
        <h2 className="text-lg font-semibold text-primary mb-4">
          Recent Link Checks
        </h2>
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          {links.length ? (
            links.map((link) => {
              const color =
                link.result === "MALICIOUS" || link.result === "FAILED"
                  ? "#C94A4A"
                  : link.result === "PENDING_REVIEW"
                    ? "#D9922B"
                    : link.result === "INCONCLUSIVE"
                      ? "#64748B"
                      : "#505F7B";
              return (
                <Link
                  key={link.id}
                  to={`/url-check/${link.id}`}
                  className="p-4 border-b border-surface-container flex flex-wrap items-center justify-between gap-3 hover:bg-surface-low"
                >
                  <div>
                    <div className="font-medium text-primary break-all">
                      {link.url}
                    </div>
                    <div className="text-xs text-secondary">
                      {date(link.ts)}
                    </div>
                  </div>
                  <span className="text-sm font-semibold" style={{ color }}>
                    {link.result}
                  </span>
                </Link>
              );
            })
          ) : (
            <p className="p-8 text-center text-secondary">
              No links checked yet.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
