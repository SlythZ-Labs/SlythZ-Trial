import { useCallback, useEffect, useState } from "react";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  type Timestamp,
} from "firebase/firestore";
import { motion } from "framer-motion";
import { Loader2, Mail, Trash2, RefreshCw, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { db } from "@/lib/firebase";
import { isValidHttpUrl } from "@/lib/validators";

export type InboxKind = "contactMessages" | "applications" | "subscribers";

interface Row {
  id: string;
  createdAt?: Timestamp;
  [key: string]: unknown;
}

const TITLES: Record<InboxKind, string> = {
  contactMessages: "Contact Messages",
  applications: "Job Applications",
  subscribers: "Newsletter Subscribers",
};

const fmt = (ts?: Timestamp) =>
  ts && typeof ts.toDate === "function"
    ? ts.toDate().toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })
    : "—";

const str = (v: unknown) => (typeof v === "string" ? v : "");

const SafeLink = ({ href, children }: { href: string; children: React.ReactNode }) =>
  // Only http(s) links are ever rendered as links (blocks javascript: URLs
  // submitted through the public forms).
  isValidHttpUrl(href) ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer nofollow"
      className="inline-flex items-center gap-1 underline underline-offset-2 break-all"
    >
      {children}
      <ExternalLink className="w-3 h-3 flex-shrink-0" />
    </a>
  ) : (
    <span className="break-all">{href}</span>
  );

const Inbox = ({ kind }: { kind: InboxKind }) => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      if (!db) throw new Error("Firebase is not configured.");
      const snap = await getDocs(
        query(collection(db, kind), orderBy("createdAt", "desc"), limit(200)),
      );
      setRows(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as Row));
    } catch (err) {
      console.error(`Failed to load ${kind}:`, err);
      setError(
        "Could not load this list. Check that the Firestore rules are deployed and that your account is in the admin allowlist.",
      );
    } finally {
      setLoading(false);
    }
  }, [kind]);

  useEffect(() => {
    load();
  }, [load]);

  const remove = async (id: string) => {
    if (!db || !window.confirm("Delete this entry permanently?")) return;
    setDeletingId(id);
    try {
      await deleteDoc(doc(db, kind, id));
      setRows((r) => r.filter((x) => x.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
      setError("Delete failed. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-bold">{TITLES[kind]}</h2>
          <p className="text-foreground/50 text-sm mt-1">
            {loading ? "Loading…" : `${rows.length} ${rows.length === 1 ? "entry" : "entries"}`}
            {rows.length === 200 ? " (latest 200)" : ""}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={load} disabled={loading} className="border-foreground/20">
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {error && (
        <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 text-sm px-4 py-3">
          {error}
        </p>
      )}

      {loading && (
        <div className="flex justify-center py-16">
          <Loader2 className="w-8 h-8 animate-spin text-foreground/40" />
        </div>
      )}

      {!loading && !error && rows.length === 0 && (
        <div className="text-center py-16 text-foreground/50">
          <Mail className="w-10 h-10 mx-auto mb-3 text-foreground/30" />
          Nothing here yet.
        </div>
      )}

      <div className="space-y-4">
        {rows.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(i, 10) * 0.03 }}
            className="glass-card"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1 space-y-1 text-sm">
                {kind === "contactMessages" && (
                  <>
                    <h3 className="font-display text-lg font-bold">{str(r.subject)}</h3>
                    <p>
                      <span className="font-semibold">{str(r.fullName)}</span>{" "}
                      <a className="underline underline-offset-2" href={`mailto:${str(r.email)}`}>{str(r.email)}</a>
                      {r.phone ? ` · ${str(r.phone)}` : ""}
                      {r.company ? ` · ${str(r.company)}` : ""}
                    </p>
                    <p className="whitespace-pre-wrap text-foreground/80 pt-2">{str(r.message)}</p>
                  </>
                )}
                {kind === "applications" && (
                  <>
                    <h3 className="font-display text-lg font-bold">{str(r.roleApplied)}</h3>
                    <p>
                      <span className="font-semibold">{str(r.fullName)}</span>{" "}
                      <a className="underline underline-offset-2" href={`mailto:${str(r.email)}`}>{str(r.email)}</a>
                      {" · "}{str(r.phone)}
                    </p>
                    <p>CV: <SafeLink href={str(r.resumeUrl)}>Open CV</SafeLink></p>
                    {r.linkedinUrl ? <p>LinkedIn: <SafeLink href={str(r.linkedinUrl)}>Profile</SafeLink></p> : null}
                    {r.coverLetter ? <p className="whitespace-pre-wrap text-foreground/80 pt-2">{str(r.coverLetter)}</p> : null}
                  </>
                )}
                {kind === "subscribers" && (
                  <p className="font-semibold">{str(r.email)}</p>
                )}
                <p className="text-foreground/40 text-xs pt-2">{fmt(r.createdAt)}</p>
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => remove(r.id)}
                disabled={deletingId === r.id}
                aria-label="Delete entry"
                className="border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 h-9 w-9 flex-shrink-0"
              >
                {deletingId === r.id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
              </Button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Inbox;
