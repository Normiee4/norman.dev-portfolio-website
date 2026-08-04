"use client";

import { useState, type FormEvent } from "react";
import { connect, socials } from "@/lib/content";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import SocialIcon from "@/components/pixel/SocialIcon";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "sending" | "sent" | "error";

export default function Connect() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          message: formData.get("message"),
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
      form.reset();
    } catch {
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
          tone="dark"
        />

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal delay={0.05}>
            <div className="flex h-full flex-col justify-between gap-8">
              <p className="max-w-md text-base leading-relaxed text-cloud-100">
                {connect.intro}
              </p>

              <div className="flex flex-col gap-3">
                {socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex w-fit items-center gap-3 border-[3px] border-cloud-50 bg-ink-900 px-4 py-2.5 font-pixel text-[9px] uppercase text-cloud-50 shadow-pixel-sm transition-[transform,background-color] duration-150 hover:-translate-y-0.5 hover:bg-ink-800"
                  >
                    <SocialIcon kind={link.icon} className="h-12 w-12" />
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form
              onSubmit={handleSubmit}
              className="pixel-notch border-[3px] border-ink-900 bg-cloud-50 p-6 shadow-pixel md:p-8"
            >
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="name"
                    className="font-pixel text-[9px] uppercase text-ink-700"
                  >
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    required
                    maxLength={80}
                    placeholder="Ada Lovelace"
                    className="rounded-none border-2 border-ink-900 bg-cloud-100 px-3 py-2 h-auto text-ink-900 placeholder:text-ink-300"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="email"
                    className="font-pixel text-[9px] uppercase text-ink-700"
                  >
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    maxLength={120}
                    placeholder="ada@example.com"
                    className="rounded-none border-2 border-ink-900 bg-cloud-100 px-3 py-2 h-auto text-ink-900 placeholder:text-ink-300"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="message"
                    className="font-pixel text-[9px] uppercase text-ink-700"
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
                    className="rounded-none border-2 border-ink-900 bg-cloud-100 px-3 py-2 text-ink-900 placeholder:text-ink-300"
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex justify-center border-[3px] border-ink-900 bg-coral-500 px-4 py-3 font-pixel text-[10px] uppercase text-ink-900 shadow-pixel transition-colors hover:bg-coral-400 active:translate-x-[2px] active:translate-y-[2px] active:shadow-pixel-sm disabled:pointer-events-none disabled:opacity-50"
                  >
                    {status === "sending" ? "Sending..." : "Send message"}
                  </button>

                  {status === "sent" && (
                    <p className="font-pixel text-[9px] uppercase text-mint-700">
                      Message sent — talk soon!
                    </p>
                  )}
                  {status === "error" && (
                    <p className="font-pixel text-[9px] uppercase text-coral-600">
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
