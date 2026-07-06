"use client";

import { useState } from "react";

import { SECTION_IDS, SITE } from "@/lib/site";

/**
 * #iletisim — contact form (Web3Forms) + contact details.
 *
 * The form POSTs to Web3Forms using an access key read from
 * NEXT_PUBLIC_WEB3FORMS_KEY (see .env.example). Static-export friendly: the
 * submit happens entirely client-side.
 *
 * NOTE (future): production will move this to Resend + a Cloudflare Pages
 * Function once the domain is verified. Web3Forms is the interim solution.
 */

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "loading" | "success" | "error";

export function Iletisim() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;

    if (!WEB3FORMS_KEY) {
      setStatus("error");
      setErrorMsg(
        "Form anahtarı tanımlı değil. Lütfen NEXT_PUBLIC_WEB3FORMS_KEY ayarlayın.",
      );
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_KEY);
    formData.append("from_name", `${SITE.name} Web Sitesi`);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Gönderim başarısız oldu. Tekrar deneyin.");
      }
    } catch {
      setStatus("error");
      setErrorMsg("Bağlantı hatası. Lütfen tekrar deneyin.");
    }
  };

  return (
    <section id={SECTION_IDS.contact} className="section-py bg-surface">
      <div className="container-page grid gap-14 lg:grid-cols-2 lg:gap-20">
        {/* Info */}
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald">
            İletişim
          </p>
          <h2 className="mt-4 text-4xl font-semibold text-ink sm:text-5xl">
            Bize ulaşın
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-secondary-ink">
            Projeleriniz ve iş birliği talepleriniz için bizimle iletişime
            geçebilirsiniz.
          </p>

          <dl className="mt-10 space-y-6 text-sm">
            <div>
              <dt className="font-semibold text-ink">Adres</dt>
              <dd className="mt-1 text-secondary-ink">{SITE.address}</dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Telefon</dt>
              <dd className="mt-1">
                <a
                  href={SITE.phoneHref}
                  className="text-secondary-ink transition-colors hover:text-emerald"
                >
                  {SITE.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">Faks</dt>
              <dd className="mt-1">
                <a
                  href={SITE.faxHref}
                  className="text-secondary-ink transition-colors hover:text-emerald"
                >
                  {SITE.fax}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-ink">E-posta</dt>
              <dd className="mt-1">
                <a
                  href={SITE.emailHref}
                  className="text-secondary-ink transition-colors hover:text-emerald"
                >
                  {SITE.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-hairline bg-bg-light p-6 sm:p-8"
        >
          <h3 className="mb-6 font-serif text-2xl font-semibold text-ink">
            İletişim Formu
          </h3>

          {/* Honeypot — hidden from users, catches bots (Web3Forms). */}
          <input
            type="checkbox"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            className="hidden"
            aria-hidden
          />

          <div className="grid gap-5">
            <Field id="name" label="Ad Soyad" type="text" autoComplete="name" />
            <Field
              id="email"
              label="E-posta"
              type="email"
              autoComplete="email"
            />
            <Field id="subject" label="Konu" type="text" />
            <div className="grid gap-2">
              <label htmlFor="message" className="text-sm font-medium text-ink">
                Mesajınız
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                required
                className="w-full resize-y rounded-md border border-hairline bg-surface px-3 py-2 text-sm text-ink outline-none transition-colors placeholder:text-secondary-ink/60 focus:border-emerald"
                placeholder="Mesajınızı yazın…"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={status === "loading"}
            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-md bg-emerald px-6 text-sm font-medium text-white transition-colors hover:bg-emerald-bright disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
          >
            {status === "loading" ? "Gönderiliyor…" : "Gönder"}
          </button>

          {/* Status messages */}
          <div aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
            {status === "success" && (
              <p className="text-emerald">
                Teşekkürler! Mesajınız iletildi, en kısa sürede dönüş yapacağız.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-600">{errorMsg}</p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  type,
  autoComplete,
}: {
  id: string;
  label: string;
  type: string;
  autoComplete?: string;
}) {
  return (
    <div className="grid gap-2">
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        autoComplete={autoComplete}
        className="h-11 w-full rounded-md border border-hairline bg-surface px-3 text-sm text-ink outline-none transition-colors placeholder:text-secondary-ink/60 focus:border-emerald"
      />
    </div>
  );
}
