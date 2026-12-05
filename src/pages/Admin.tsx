import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useThemedLogo } from "@/hooks/useThemedLogo";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { isAdminEmail } from "@/lib/admin";
import { useNoIndex } from "@/hooks/useNoIndex";
import Inbox, { type InboxKind } from "@/components/admin/Inbox";
import {
  getJobs,
  addJob,
  updateJob,
  deleteJob,
  type Job,
  type JobFormData,
} from "@/lib/jobs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Briefcase,
  MapPin,
  Clock,
  Building2,
  X,
  Save,
  Loader2,
  AlertTriangle,
  FileText,
  Inbox as InboxIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

/* ─── empty job form ─── */
const emptyForm: JobFormData = {
  title: "",
  department: "",
  location: "",
  type: "Full-time",
  description: "",
  requirements: "",
  benefits: "",
};

/* ─── component ─── */
type Tab = "jobs" | InboxKind;

const TABS: { id: Tab; label: string }[] = [
  { id: "jobs", label: "Jobs" },
  { id: "contactMessages", label: "Messages" },
  { id: "applications", label: "Applications" },
  { id: "subscribers", label: "Subscribers" },
];

const Admin = () => {
  useNoIndex();
  const logo = useThemedLogo();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);

  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);

  // modal state
  const [showModal, setShowModal] = useState(false);
  const [editingJob, setEditingJob] = useState<Job | null>(null);
  const [form, setForm] = useState<JobFormData>(emptyForm);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");
  const [listError, setListError] = useState("");
  const [deleteError, setDeleteError] = useState("");
  const [tab, setTab] = useState<Tab>("jobs");

  // delete confirmation
  const [deletingJob, setDeletingJob] = useState<Job | null>(null);
  const [deleting, setDeleting] = useState(false);

  /* auth guard */
  useEffect(() => {
    if (!auth) {
      navigate("/admin/login", { replace: true });
      return;
    }
    const unsub = onAuthStateChanged(auth, async (u) => {
      // Signed in but not on the admin allowlist: sign out and send back to
      // the login page. (Firestore rules enforce the same list server-side.)
      if (u && !isAdminEmail(u.email)) {
        await signOut(auth);
        navigate("/admin/login", { replace: true, state: { denied: true } });
        return;
      }
      setUser(u);
      setAuthChecked(true);
      if (!u) navigate("/admin/login", { replace: true });
    });
    return unsub;
  }, [navigate]);

  /* fetch jobs */
  const fetchJobs = useCallback(async () => {
    setLoading(true);
    setListError("");
    try {
      setJobs(await getJobs());
    } catch (err) {
      console.error("Failed to fetch jobs:", err);
      setListError("Could not load job postings. Please refresh and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) fetchJobs();
  }, [user, fetchJobs]);

  /* handlers */
  const handleSignOut = async () => {
    if (auth) await signOut(auth);
    navigate("/admin/login", { replace: true });
  };

  const openAddModal = () => {
    setFormError("");
    setEditingJob(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEditModal = (job: Job) => {
    setFormError("");
    setEditingJob(job);
    setForm({
      title: job.title,
      department: job.department,
      location: job.location,
      type: job.type,
      description: job.description,
      requirements: job.requirements || "",
      benefits: job.benefits || "",
    });
    setShowModal(true);
  };

  const closeModal = () => {
    if (saving) return;
    setFormError("");
    setShowModal(false);
    setEditingJob(null);
    setForm(emptyForm);
  };

  const handleSave = async () => {
    if (!form.title.trim() || !form.department.trim() || !form.location.trim()) {
      setFormError("Job title, department and location are required.");
      return;
    }
    setFormError("");
    setSaving(true);
    try {
      if (editingJob) {
        await updateJob(editingJob.id, form);
      } else {
        await addJob(form);
      }
      setSaving(false);
      await fetchJobs();
      setShowModal(false);
      setEditingJob(null);
      setForm(emptyForm);
    } catch (err) {
      console.error("Save failed:", err);
      const code = (err as { code?: string })?.code;
      setFormError(
        code === "permission-denied"
          ? "Permission denied. Your account is not allowed to edit jobs (check the Firestore rules and admin allowlist)."
          : "Could not save the position. Please check your connection and try again.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!deletingJob) return;
    setDeleting(true);
    setDeleteError("");
    try {
      await deleteJob(deletingJob.id);
      await fetchJobs();
      setDeletingJob(null);
    } catch (err) {
      console.error("Delete failed:", err);
      setDeleteError("Could not delete this position. Please try again.");
    } finally {
      setDeleting(false);
    }
  };

  /* Escape closes whichever modal is open */
  useEffect(() => {
    if (!showModal && !deletingJob) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (deletingJob) {
        if (!deleting) {
          setDeleteError("");
          setDeletingJob(null);
        }
      } else if (!saving) {
        setFormError("");
        setShowModal(false);
        setEditingJob(null);
        setForm(emptyForm);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showModal, deletingJob, deleting, saving]);

  /* guard render */
  if (!authChecked) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-foreground/40" />
      </div>
    );
  }
  if (!user) return null;

  /* ─── UI ─── */
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Ambient blobs */}

      {/* ─── Header ─── */}
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logo} alt="SlythZ Logo" className="h-9 w-auto" />
            <div>
              <h1 className="font-display font-bold text-lg leading-none">
                Admin Panel
              </h1>
              <p className="text-foreground/40 text-xs mt-0.5">
                {user.email}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSignOut}
            className="border-foreground/20 text-foreground hover:bg-foreground hover:text-background"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </header>

      {/* ─── Main ─── */}
      <main className="container mx-auto px-6 py-10 relative z-10">
        {/* Tabs */}
        <nav
          aria-label="Admin sections"
          className="flex flex-wrap gap-2 mb-8 border-b border-border/50 pb-4"
        >
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? "page" : undefined}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors inline-flex items-center gap-2 ${
                tab === t.id
                  ? "bg-foreground text-background"
                  : "text-foreground/60 hover:bg-foreground/10"
              }`}
            >
              {t.id === "jobs" ? <Briefcase className="w-4 h-4" /> : <InboxIcon className="w-4 h-4" />}
              {t.label}
            </button>
          ))}
        </nav>

        {tab !== "jobs" ? (
          <Inbox key={tab} kind={tab} />
        ) : (
        <>
        {/* Title bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold">
              Job Postings
            </h2>
            <p className="text-foreground/50 text-sm mt-1">
              {jobs.length} {jobs.length === 1 ? "position" : "positions"}{" "}
              listed
            </p>
          </div>
          <motion.div>
            <Button onClick={openAddModal} className="btn-hero">
              <Plus className="w-5 h-5 mr-2" />
              Add Position
            </Button>
          </motion.div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-foreground/40" />
          </div>
        )}

        {listError && (
          <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 text-sm px-4 py-3">
            {listError}
          </p>
        )}

        {/* Empty state */}
        {!loading && !listError && jobs.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-foreground/5 flex items-center justify-center">
              <Briefcase className="w-10 h-10 text-foreground/30" />
            </div>
            <h3 className="font-display text-xl font-bold mb-2">
              No positions yet
            </h3>
            <p className="text-foreground/50 mb-6 max-w-sm mx-auto">
              Create your first job posting and it will appear on the Careers
              page automatically.
            </p>
            <Button onClick={openAddModal} className="btn-hero">
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Position
            </Button>
          </motion.div>
        )}

        {/* Job cards */}
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {jobs.map((job, i) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="glass-card flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex-1 min-w-0">
                  <h3 className="font-display text-lg font-bold mb-1 truncate">
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/50">
                    <span className="flex items-center gap-1">
                      <Building2 size={14} />
                      {job.department}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {job.type}
                    </span>
                  </div>
                  {job.description && (
                    <p className="text-foreground/40 text-sm mt-2 line-clamp-2">
                      {job.description}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  <motion.div
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => openEditModal(job)}
                      aria-label={`Edit ${job.title}`}
                      className="border-foreground/15 hover:bg-foreground hover:text-background h-9 w-9"
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </motion.div>
                  <motion.div
                  >
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => {
                      setDeleteError("");
                      setDeletingJob(job);
                    }}
                      className="border-red-500/30 text-red-500 hover:bg-red-500 hover:text-white hover:border-red-500 h-9 w-9"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        </>
        )}
      </main>

      {/* ─── Add / Edit Modal ─── */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
            />

            {/* panel */}
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              role="dialog"
              aria-modal="true"
              aria-label={editingJob ? "Edit position" : "Add position"}
              className="relative z-10 w-full max-w-lg bg-background border border-border/60 rounded-2xl shadow-2xl"
            >
              {/* modal header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-border/40">
                <h3 className="font-display text-xl font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  {editingJob ? "Edit Position" : "Add Position"}
                </h3>
                <button
                  onClick={closeModal}
                  aria-label="Close"
                  className="p-2 hover:bg-foreground/10 rounded-xl transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* modal body */}
              <div className="p-6 space-y-5 max-h-[65vh] overflow-y-auto">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Briefcase className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                    Job Title *
                  </label>
                  <Input
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    placeholder="e.g. Senior Full-Stack Developer"
                    className="bg-card border-border"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <Building2 className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                      Department *
                    </label>
                    <Input
                      value={form.department}
                      onChange={(e) =>
                        setForm({ ...form, department: e.target.value })
                      }
                      placeholder="e.g. Engineering"
                      className="bg-card border-border"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      <MapPin className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                      Location *
                    </label>
                    <Input
                      value={form.location}
                      onChange={(e) =>
                        setForm({ ...form, location: e.target.value })
                      }
                      placeholder="e.g. Remote / USA"
                      className="bg-card border-border"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Clock className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                    Employment Type
                  </label>
                  <select
                    value={form.type}
                    onChange={(e) =>
                      setForm({ ...form, type: e.target.value })
                    }
                    className="flex h-10 w-full rounded-md border border-border bg-card px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Internship">Internship</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <FileText className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                    Description
                  </label>
                  <Textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Briefly describe the role, responsibilities, and requirements…"
                    rows={4}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <FileText className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                    Requirements
                  </label>
                  <Textarea
                    value={form.requirements || ""}
                    onChange={(e) =>
                      setForm({ ...form, requirements: e.target.value })
                    }
                    placeholder="List the key requirements and qualifications…"
                    rows={4}
                    className="bg-card border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <FileText className="inline w-4 h-4 mr-1.5 -mt-0.5" />
                    Benefits
                  </label>
                  <Textarea
                    value={form.benefits || ""}
                    onChange={(e) =>
                      setForm({ ...form, benefits: e.target.value })
                    }
                    placeholder="List the perks and benefits…"
                    rows={4}
                    className="bg-card border-border"
                  />
                </div>
              </div>

              {formError && (
                <p role="alert" className="mx-6 mb-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 text-sm px-4 py-3">
                  {formError}
                </p>
              )}

              {/* modal footer */}
              <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-border/40">
                <Button
                  variant="outline"
                  onClick={closeModal}
                  className="border-foreground/20"
                >
                  Cancel
                </Button>
                <motion.div
                >
                  <Button
                    onClick={handleSave}
                    disabled={saving}
                    className="btn-hero"
                  >
                    {saving ? (
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    ) : (
                      <Save className="w-4 h-4 mr-2" />
                    )}
                    {editingJob ? "Update" : "Create"}
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Delete Confirmation Modal ─── */}
      <AnimatePresence>
        {deletingJob && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => {
                if (!deleting) {
                  setDeleteError("");
                  setDeletingJob(null);
                }
              }}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", stiffness: 200, damping: 24 }}
              role="alertdialog"
              aria-modal="true"
              aria-label="Delete position"
              className="relative z-10 w-full max-w-sm bg-background border border-border/60 rounded-2xl shadow-2xl p-6 text-center"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-display text-xl font-bold mb-2">
                Delete Position?
              </h3>
              <p className="text-foreground/50 text-sm mb-6">
                Are you sure you want to delete{" "}
                <span className="font-semibold text-foreground">
                  "{deletingJob.title}"
                </span>
                ? This action cannot be undone.
              </p>
              {deleteError && (
                <p role="alert" className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 text-red-500 text-sm px-4 py-3">
                  {deleteError}
                </p>
              )}
              <div className="flex items-center justify-center gap-3">
                <Button
                  variant="outline"
                  onClick={() => {
                    setDeleteError("");
                    setDeletingJob(null);
                  }}
                  disabled={deleting}
                  className="border-foreground/20"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleDelete}
                  disabled={deleting}
                  className="bg-red-500 hover:bg-red-600 text-white"
                >
                  {deleting ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : (
                    <Trash2 className="w-4 h-4 mr-2" />
                  )}
                  Delete
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Admin;
