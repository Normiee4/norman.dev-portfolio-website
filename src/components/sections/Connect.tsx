"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check } from "lucide-react";
import { connect, socials } from "@/lib/content";
import { sendContactMessage } from "@/lib/email";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import SocialIcon from "@/components/pixel/SocialIcon";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "sent" | "error" | "cooldown";

const RATE_LIMIT_MS = 10_000;
const SENT_DURATION_MS = 3_500;

export default function Connect() {
  const [status, setStatus] = useState<Status>("idle");
  const lastSentRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (status !== "sent") return;
    const timer = setTimeout(() => setStatus("idle"), SENT_DURATION_MS);
    return () => clearTimeout(timer);
  }, [status]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const now = Date.now();

    if (now - lastSentRef.current < RATE_LIMIT_MS) {
      setStatus("cooldown");
      return;
    }
    lastSentRef.current = now;
    setStatus("sending");

    const formData = new FormData(form);
    const name = String(formData.get("from_name") ?? "");
    const email = String(formData.get("reply_to") ?? "");
    const message = String(formData.get("message") ?? "");

    try {
      await sendContactMessage({ name, email, message });
      setStatus("sent");
      form.reset();
    } catch (error) {
      console.error("EmailJS failed:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="connect"
      className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-28"
    >
      <Reveal>
        <SectionHeading
          eyebrow={connect.eyebrow}
          lead={connect.headingLead}
          accent={connect.headingAccent}
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-8">
              <p className="max-w-md text-base leading-relaxed text-ink-700">
                {connect.intro}
              </p>

              <div className="flex flex-col gap-3">
                {socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-3 rounded-lg border border-cloud-400 bg-cloud-50 px-4 py-2.5 text-sm font-medium text-ink-900 shadow-card-sm transition-[border-color,background-color,color,transform] duration-150 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                  >
                    <SocialIcon kind={link.icon} className="h-5 w-5" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-cloud-400 bg-cloud-50 p-6 shadow-card md:p-8"
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="name"
                    className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-700"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="from_name"
                    required
                    maxLength={80}
                    placeholder="Ada Lovelace"
                    className="rounded-lg border-cloud-400 bg-cloud-100 px-3 py-2 h-auto text-ink-900 placeholder:text-ink-400"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-700"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="reply_to"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="ada@example.com"
                    className="rounded-lg border-cloud-400 bg-cloud-100 px-3 py-2 h-auto text-ink-900 placeholder:text-ink-400"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="message"
                    className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-ink-700"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    required
                    maxLength={2000}
                    rows={5}
                    placeholder="Tell me about the role or project..."
                    className="rounded-lg border-cloud-400 bg-cloud-100 px-3 py-2 text-ink-900 placeholder:text-ink-400"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <motion.button
                    type="submit"
                    disabled={status === "sending" || status === "cooldown"}
                    animate={status === "sent" ? "sent" : status === "sending" ? "sending" : "idle"}
                    variants={{
                      idle: { scale: 1 },
                      sending: { scale: 0.98 },
                      sent: { scale: 1 },
                    }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 400, damping: 25 }
                    }
                    className={`inline-flex w-full items-center justify-center rounded-lg px-4 py-3 text-sm font-semibold shadow-card-sm transition-[background-color,box-shadow] duration-150 hover:shadow-card active:translate-y-px disabled:pointer-events-none disabled:opacity-50 ${
                      status === "sent"
                        ? "bg-red-600 text-cloud-50"
                        : "bg-ink-900 text-cloud-50 hover:bg-ink-700"
                    }`}
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {status === "sent" ? (
                        <motion.span
                          key="sent"
                          initial={{ opacity: 0, scale: 0.6 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 500, damping: 30 }
                          }
                          className="inline-flex items-center gap-2"
                        >
                          <Check className="h-4 w-4" aria-hidden="true" />
                          Message sent!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="label"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: reducedMotion ? 0 : 0.15 }}
                          className="inline-flex items-center justify-center gap-2"
                        >
                          {status === "sending" ? "Sending..." : "Send message"}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>

                  {status === "cooldown" && (
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-red-600">
                      Slow down — one message per 10 seconds.
                    </p>
                  )}
                  {status === "error" && (
                    <p className="font-mono text-xs font-bold uppercase tracking-[0.15em] text-red-600">
                      Something went wrong. Try emailing me directly.
                    </p>
                  )}
                </div>
              </div>
            </form>
          </Reveal>
        </div>
      </Reveal>
    </section>
  );
}
