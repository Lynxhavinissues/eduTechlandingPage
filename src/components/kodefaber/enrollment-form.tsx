import { useState, type FormEvent } from "react";
import { Mail, Phone, ArrowRight, CheckCircle2, Loader2 } from "lucide-react";

declare global {
  interface Window {
    SKILLACROSS_FORM_ENDPOINT?: string;
  }
}

const YEAR_OPTIONS = [
  "1st Year",
  "2nd Year",
  "3rd Year",
  "4th Year",
  "Postgraduate",
  "Graduate / Working",
] as const;

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;

export function EnrollmentForm({ endpoint: endpointProp }: { endpoint?: string } = {}) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [college, setCollege] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState("");
  const [department, setDepartment] = useState("");
  const [experience, setExperience] = useState<(typeof EXPERIENCE_LEVELS)[number] | "">("");
  const [aiGoal, setAiGoal] = useState("");
  const [agreed, setAgreed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (!experience) {
      setError("Please select your coding experience level.");
      return;
    }
    if (!agreed) {
      setError("Please agree to be contacted regarding this workshop.");
      return;
    }

    const payload = {
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      college: college.trim(),
      yearOfStudy,
      department: department.trim(),
      experience,
      aiGoal: aiGoal.trim(),
      agreed,
      submittedAt: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const endpoint =
        endpointProp ||
        (typeof window !== "undefined" && window.SKILLACROSS_FORM_ENDPOINT) ||
        import.meta.env.VITE_FORM_ENDPOINT_ADS2;

      if (endpoint) {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }
      }

      const link = document.createElement("a");
      link.href = "/assets/Gen%20AI%20Cohort%20Syllabus.pdf";
      link.download = "Gen AI Cohort Syllabus.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setFullName("");
    setEmail("");
    setPhone("");
    setCollege("");
    setYearOfStudy("");
    setDepartment("");
    setExperience("");
    setAiGoal("");
    setAgreed(false);
    setSubmitted(false);
    setError(null);
  }

  return (
    <div className="mx-auto w-full max-w-[920px] overflow-hidden rounded-xl border border-border bg-card shadow-[var(--shadow-surface)]">
      {/* Window Title Bar */}
      <div className="flex items-center justify-between border-b border-border bg-background px-5 py-3 text-foreground">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full border border-black/30 bg-[#ff5f56]" />
          <span className="h-3 w-3 rounded-full border border-black/30 bg-[#ffbd2e]" />
          <span className="h-3 w-3 rounded-full border border-black/30 bg-[#27c93f]" />
        </div>
        <span className="font-mono text-xs font-bold tracking-[0.14em] uppercase">
          STUDENT ENROLLMENT FORM
        </span>
        <span className="hidden font-mono text-xs font-bold tracking-[0.08em] sm:inline">
          10:00 AM - 2:00 PM
        </span>
      </div>

      {/* Form Body */}
      <div className="p-6 sm:p-8">
        {submitted ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-primary/40 bg-primary/15 text-primary">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-foreground">
              You&apos;re enrolled, {fullName.split(" ")[0] || "builder"}!
            </h3>
            <p className="mt-2 max-w-md text-sm text-muted-foreground">
              We&apos;ve received your registration for the AI Twin workshop. Keep an eye on{" "}
              <span className="text-foreground">{email}</span> for your session details.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-6 rounded-md border border-border bg-secondary px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              Submit another response
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-full-name"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  Full Name <span className="text-primary">*</span>
                </label>
                <input
                  id="enroll-full-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Ananya Verma"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Email Address */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-email"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  Email Address <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="enroll-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@college.edu"
                    className="w-full rounded-md border border-border bg-background py-2.5 pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* Mobile / WhatsApp Number */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-phone"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  Mobile Number / WhatsApp Number <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <input
                    id="enroll-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-md border border-border bg-background py-2.5 pr-3.5 pl-10 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              </div>

              {/* College / University Name */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-college"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  College / University Name <span className="text-primary">*</span>
                </label>
                <input
                  id="enroll-college"
                  type="text"
                  required
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  placeholder="e.g. RV College of Engineering"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              {/* Current Year of Study */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-year"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  Current Year of Study <span className="text-primary">*</span>
                </label>
                <select
                  id="enroll-year"
                  required
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(e.target.value)}
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="" disabled>
                    Select your year
                  </option>
                  {YEAR_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              {/* Department / Course */}
              <div className="space-y-2">
                <label
                  htmlFor="enroll-department"
                  className="block text-xs font-semibold tracking-wide text-foreground"
                >
                  Department / Course <span className="text-primary">*</span>
                </label>
                <input
                  id="enroll-department"
                  type="text"
                  required
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="e.g. B.Tech Computer Science"
                  className="w-full rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>
            </div>

            {/* Coding Experience */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold tracking-wide text-foreground">
                Coding Experience <span className="text-primary">*</span>
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {EXPERIENCE_LEVELS.map((level) => {
                  const selected = experience === level;
                  return (
                    <label
                      key={level}
                      className={`flex cursor-pointer items-center gap-3 rounded-md border px-4 py-2.5 text-sm font-medium transition-colors ${
                        selected
                          ? "border-primary bg-primary/10 text-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                      }`}
                    >
                      <input
                        type="radio"
                        name="coding-experience"
                        value={level}
                        checked={selected}
                        onChange={() => setExperience(level)}
                        className="sr-only"
                      />
                      <span
                        className={`flex h-4 w-4 items-center justify-center rounded-full border ${
                          selected ? "border-primary" : "border-muted-foreground/60"
                        }`}
                      >
                        {selected && <span className="h-2 w-2 rounded-full bg-primary" />}
                      </span>
                      {level}
                    </label>
                  );
                })}
              </div>
            </div>

            {/* What do you want to build with AI? */}
            <div className="space-y-2">
              <label
                htmlFor="enroll-ai-goal"
                className="block text-xs font-semibold tracking-wide text-foreground"
              >
                What do you want to build with AI?{" "}
                <span className="text-muted-foreground">(Optional)</span>
              </label>
              <textarea
                id="enroll-ai-goal"
                rows={3}
                value={aiGoal}
                onChange={(e) => setAiGoal(e.target.value)}
                placeholder="e.g. An AI Twin that answers questions about my coding projects and study notes..."
                className="w-full resize-y rounded-md border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Consent Checkbox */}
            <label className="flex cursor-pointer items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-border bg-background accent-[var(--primary)]"
              />
              <span>I agree to be contacted regarding this workshop and my registration.</span>
            </label>

            {error && (
              <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-2 text-xs text-destructive">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-border bg-background px-6 py-3.5 font-mono text-xs font-bold tracking-[0.1em] text-foreground uppercase transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  SUBMITTING...
                </>
              ) : (
                <>
                  YES! I WANT TO BUILD MY AI TWIN
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
