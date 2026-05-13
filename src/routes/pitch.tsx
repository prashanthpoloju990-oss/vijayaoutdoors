import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, CheckCircle2, Upload, FileText } from "lucide-react";

export const Route = createFileRoute("/pitch")({
  head: () => ({
    meta: [
      { title: "Pitch Your Idea — MR.HUB" },
      { name: "description", content: "Submit your startup idea to MR.HUB and get matched with investors who back your category and stage." },
    ],
  }),
  component: PitchPage,
});

function PitchPage() {
  const [submitted, setSubmitted] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);

  return (
    <section className="bg-secondary/40 min-h-[calc(100vh-4rem)]">
      <div className="mx-auto max-w-5xl px-6 lg:px-10 py-20 lg:py-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Submit your idea</p>
          <h1 className="mt-3 font-display text-4xl lg:text-5xl tracking-tight">
            Tell us what you're building.
          </h1>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Five minutes. No deck required. We review every submission within
            48 hours and get back to you personally.
          </p>
          <ul className="mt-8 space-y-3 text-sm">
            {[
              "Direct intros to relevant investors",
              "Free positioning review by our team",
              "Optional inclusion in our weekly digest",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2 text-foreground/80">
                <CheckCircle2 size={16} className="text-brand mt-0.5 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
            className="rounded-3xl border border-border bg-card p-8 shadow-elev space-y-5"
          >
            {submitted ? (
              <div className="py-12 text-center">
                <span className="mx-auto h-12 w-12 grid place-items-center rounded-md bg-brand text-brand-foreground">
                  <CheckCircle2 />
                </span>
                <h2 className="mt-5 font-display text-2xl">Pitch received.</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  We'll be in touch within 48 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Founder name" placeholder="Jane Doe" />
                  <Field label="Email" placeholder="jane@startup.com" type="email" />
                </div>
                <Field label="Startup name" placeholder="Acme AI" />
                <Field label="One-line pitch" placeholder="The simplest way to…" />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Select label="Category" options={["AI", "Fintech", "ClimateTech", "HealthTech", "AgriTech", "Food", "Other"]} />
                  <Select label="Stage" options={["Idea", "Pre-seed", "Seed", "Series A"]} />
                </div>
                <Field label="Funding required" placeholder="$500K" />
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Tell us more</label>
                  <textarea
                    rows={5}
                    placeholder="Problem, traction so far, what makes you the team to do this…"
                    className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40 transition resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-muted-foreground">Business plan or pitch deck (PDF)</label>
                  <div className="mt-2">
                    <div
                      className="relative border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-brand/40 transition-colors cursor-pointer"
                      onClick={() => document.getElementById('pdf-upload')?.click()}
                    >
                      <input
                        id="pdf-upload"
                        type="file"
                        accept=".pdf"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file && file.type === 'application/pdf') {
                            setPdfFile(file);
                          }
                        }}
                      />
                      {pdfFile ? (
                        <div className="flex items-center justify-center gap-3">
                          <FileText className="text-brand" size={24} />
                          <div className="text-left">
                            <p className="text-sm font-medium text-foreground">{pdfFile.name}</p>
                            <p className="text-xs text-muted-foreground">{(pdfFile.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center gap-3">
                          <Upload className="text-muted-foreground" size={24} />
                          <div>
                            <p className="text-sm font-medium text-foreground">Drop your PDF here or click to browse</p>
                            <p className="text-xs text-muted-foreground">Maximum file size: 10MB</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-brand text-brand-foreground px-5 py-3 text-sm shadow-soft hover:opacity-95"
                >
                  Submit pitch <ArrowRight size={16} />
                </button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, ...rest }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <input
        {...rest}
        className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40 transition"
      />
    </div>
  );
}

function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="text-xs uppercase tracking-widest text-muted-foreground">{label}</label>
      <select className="mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-foreground/40 transition">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
