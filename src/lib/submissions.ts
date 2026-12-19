/**
 * Public forms are sent by email through FormSubmit (https://formsubmit.co).
 * There is no database and no login: every submission lands in these inboxes.
 * The first address is the main recipient, the rest receive a copy (CC).
 * FormSubmit asks the main address to confirm once, on the very first
 * submission, by clicking a link in an email it sends.
 */
export const FORM_RECIPIENTS = ["slythz@outlook.com", "promitsrkr@gmail.com", "yeaminmahmudres@gmail.com"];

const ENDPOINT = "https://formsubmit.co/ajax/";
const SUBMIT_TIMEOUT_MS = 15000;

export class SubmissionError extends Error {
  code: string;
  constructor(message: string, code = "unknown") {
    super(message);
    this.name = "SubmissionError";
    this.code = code;
  }
}

const clean = (data: Record<string, unknown>) => {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v === undefined || v === null) continue;
    const text = String(v).trim();
    if (text) out[k] = text;
  }
  return out;
};

const send = async (subject: string, fields: Record<string, unknown>) => {
  const [main, ...cc] = FORM_RECIPIENTS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), SUBMIT_TIMEOUT_MS);
  try {
    const res = await fetch(ENDPOINT + encodeURIComponent(main), {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        ...clean(fields),
        _subject: subject,
        _template: "table",
        _captcha: "false",
        ...(cc.length ? { _cc: cc.join(",") } : {}),
      }),
      signal: controller.signal,
    });
    const body = await res.json().catch(() => ({}));
    const ok = res.ok && (body.success === true || body.success === "true");
    if (!ok) throw new SubmissionError("Could not send your message.", "rejected");
  } catch (err) {
    if (err instanceof SubmissionError) throw err;
    const aborted = (err as { name?: string })?.name === "AbortError";
    throw new SubmissionError(
      aborted ? "The request timed out." : "Could not send your message.",
      aborted ? "timeout" : "network",
    );
  } finally {
    clearTimeout(timer);
  }
};

export interface ContactSubmission {
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
}

export const submitContactMessage = (data: ContactSubmission) =>
  send(`Website contact: ${data.subject}`.slice(0, 150), {
    name: data.fullName,
    email: data.email,
    phone: data.phone,
    company: data.company,
    subject: data.subject,
    message: data.message,
  });

export interface ApplicationSubmission {
  fullName: string;
  email: string;
  phone: string;
  roleApplied: string;
  resumeUrl: string;
  linkedinUrl?: string;
  coverLetter?: string;
}

export const submitApplication = (data: ApplicationSubmission) =>
  send(`Job application: ${data.roleApplied}`.slice(0, 150), {
    name: data.fullName,
    email: data.email,
    phone: data.phone,
    role: data.roleApplied,
    resume_link: data.resumeUrl,
    linkedin: data.linkedinUrl,
    cover_letter: data.coverLetter,
  });

export type SubscribeResult = "subscribed" | "already";

export const subscribeToNewsletter = async (rawEmail: string): Promise<SubscribeResult> => {
  const email = rawEmail.trim().toLowerCase();
  await send("Newsletter signup", { email, message: `${email} asked to join the newsletter.` });
  return "subscribed";
};

export const submitChatTranscript = (history: { role: "user" | "assistant"; text: string }[]) =>
  send("Website chat conversation", {
    conversation: history.map((m) => (m.role === "user" ? "Visitor: " : "Bot: ") + m.text).join("\n"),
  });
